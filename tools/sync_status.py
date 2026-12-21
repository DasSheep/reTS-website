#!/usr/bin/env python3
"""Pull the public status figures from the engine tracker into the site.

Reads only the tracker's generated coverage data and the current milestone
worklist, and writes website/src/data/status.json. Nothing else is
copied; public labels are fixed below.

    python tools/sync_status.py --rets <engine checkout> [--check]

--check exits 1 when the committed status.json is out of date (for a hook).
"""
import argparse, csv, json, re, subprocess, sys
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "website" / "src" / "data" / "status.json"

# Public names for the milestones; RE-TS titles are internal shorthand.
MILESTONES = {
    "M1": ("Map drawing", "Terrain, shroud and map features drawn as the original draws them."),
    "M2": ("Objects drawn", "Buildings, units, overlays and animations on the map."),
    "M3": ("Simulation", "The game rules running headless, checked frame by frame against the original."),
    "M4": ("Playable Tiberian Sun and Firestorm", "Skirmish and campaign playable from the menu to the score screen."),
    "M5": ("Red Alert 2 and Yuri's Revenge", "The same engine running RA2 and YR."),
}
# Parts of a milestone (an id with a letter after the number, such as M5a). The
# status page shows the parts of M5 as the milestones of Red Alert 2 and Yuri's Revenge.
PARTS = {
    "M5a": ("Map drawing", "Terrain, lighting, shroud and ore drawn as the original draws them, in every theater of both games."),
    "M5b": ("Objects and sidebar drawn", "Buildings, vehicles, infantry, ships and aircraft on the map, with the sidebar and radar."),
    "M5c": ("Simulation", "A skirmish's rules running, checked frame by frame against the original."),
    "M5d": ("Playable skirmish", "Skirmish playable from the setup screen to the score screen."),
    "M5e": ("The whole game", "Menus, campaigns, movies, saving and loading, random maps and network play."),
}
# Public notes for a milestone that was done and is being checked again.
REOPENED = {
    "M3": "Being checked again: routines marked as ported by hand are compared with the original "
          "once more, and long games are played against the original game.",
}
# Public labels for the M4 worklist rows, by row number (RE-TS wording is internal).
M4_LABELS = {
    1: "Game clock, window and scrolling",
    2: "Mouse, selection and orders",
    3: "Sidebar, radar and building placement",
    4: "Sound, unit voices and music",
    5: "Skirmish setup, victory, score and restart",
    6: "Campaign flow (briefings, map choice, carry-over)",
    7: "Movies",
    8: "Options, saving and loading",
    9: "Random maps",
    10: "Network play and replays",
}
GATE_PUBLIC = {
    "G1": "Reference work for Red Alert 2 and Yuri's Revenge must be finished first.",
}


def tsv(path):
    lines = [l for l in path.read_text(encoding="utf-8").splitlines() if l and not l.startswith("#")]
    return list(csv.DictReader(lines, delimiter="\t"))


def m4_items(worklist):
    items = []
    for line in worklist.read_text(encoding="utf-8").splitlines():
        m = re.match(r"\|\s*(\d+)\s*\|([^|]+)\|[^|]*\|([^|]+)\|", line)
        if not m:
            continue
        name, state = m.group(2).strip(), m.group(3).strip().lower()
        if state.startswith("open"):
            s = "open"
        elif "done" in state:
            s = "done"
        else:
            s = "partial"
        label = M4_LABELS.get(int(m.group(1)))
        if label is None:
            sys.exit(f"M4 worklist row {m.group(1)} has no public label; add it to M4_LABELS")
        items.append({"item": label, "state": s})
    return items


def ratio(counts):
    """Share of the in-scope functions that are fully ported, in percent; None when there are none."""
    scope = sum(counts.get(k, 0) for k in ("ported", "partial", "stubbed", "missing"))
    return round(100 * counts.get("ported", 0) / scope) if scope else None


def totals(counts):
    return {"percent": ratio(counts), "ported": counts.get("ported", 0),
            "partial": counts.get("partial", 0) + counts.get("stubbed", 0),
            "inScope": sum(counts.get(k, 0) for k in ("ported", "partial", "stubbed", "missing"))}


def build(rets):
    cov = rets / "docs" / "native" / "coverage"
    summary = json.loads((cov / "summary.json").read_text(encoding="utf-8"))
    f = summary["functions"]
    ra2 = json.loads((cov / "ra2" / "summary.json").read_text(encoding="utf-8"))
    checks, frames = {}, 0
    for row in tsv(cov / "retail-checks.tsv"):
        if row["state"] == "retail-exact" and "CRC per frame" in row["check"]:
            m = re.search(r"([\d,]+) frames", row["evidence"])
            frames = max(frames, int(m.group(1).replace(",", ""))) if m else frames
        c = checks.setdefault(row["milestone"], {"exact": 0, "total": 0})
        c["total"] += 1
        c["exact"] += row["state"] == "retail-exact"
    for row in tsv(cov / "ra2" / "retail-checks.tsv"):
        c = checks.setdefault(row["milestone"], {"exact": 0, "total": 0})
        c["total"] += 1
        c["exact"] += row["state"] == "retail-exact"
    gates = {g["gate"]: g for g in tsv(cov / "gates.tsv")}
    milestones = []
    for row in tsv(cov / "milestones.tsv"):
        mid = row["milestone"]
        part = re.fullmatch(r"(M\d+)[a-z]", mid)
        if part:
            if mid not in PARTS:
                sys.exit(f"milestone part {mid} has no public label; add it to PARTS")
            parent = next((m for m in milestones if m["id"] == part.group(1)), None)
            if parent is None:
                sys.exit(f"milestone part {mid} comes before its milestone")
            title, blurb = PARTS[mid]
            parent.setdefault("parts", []).append({
                "id": mid, "title": title, "blurb": blurb, "state": row["state"],
                "percent": ratio(ra2["milestones"].get(mid, {})),
                "retailChecks": checks.get(mid, {"exact": 0, "total": 0}),
            })
            continue
        title, blurb = MILESTONES.get(mid, (row["title"], ""))
        entry = {
            "id": mid, "title": title, "blurb": blurb, "state": row["state"],
            "percent": ratio(ra2["functions"] if mid == "M5" else summary["milestones"].get(mid, {})),
            "retailChecks": checks.get(mid, {"exact": 0, "total": 0}),
        }
        blocking = [g for g in gates.values() if g["blocks"] == mid and g["state"] != "done"]
        if row["state"] != "done" and mid in REOPENED:
            entry["note"] = REOPENED[mid]
        if blocking:
            entry["waitingOn"] = [GATE_PUBLIC.get(g["gate"], "A prerequisite is not finished.") for g in blocking]
        milestones.append(entry)
    head = subprocess.run(["git", "-C", str(rets), "log", "-1", "--format=%cI"],
                          capture_output=True, text=True, check=True).stdout.strip()
    worklist = rets / "docs" / "native" / "M4_WORKLIST.md"
    return {
        "asOf": head[:10],
        "tsfs": totals(f),
        "ra2yr": totals(ra2["functions"]),
        "framesMatched": frames,
        "milestones": milestones,
        "m4Items": m4_items(worklist) if worklist.exists() else [],
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--rets", required=True, type=Path)
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    data = json.dumps(build(a.rets.resolve()), indent=1, ensure_ascii=False) + "\n"
    if a.check:
        ok = OUT.exists() and OUT.read_text(encoding="utf-8") == data
        print("status.json up to date" if ok else "status.json is stale; run without --check")
        sys.exit(0 if ok else 1)
    OUT.write_text(data, encoding="utf-8")
    print(f"wrote {OUT}")


if __name__ == "__main__":
    main()
