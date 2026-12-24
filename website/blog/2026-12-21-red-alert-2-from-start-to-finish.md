---
slug: red-alert-2-from-start-to-finish
title: Red Alert 2 plays from start to finish
date: 2026-12-21T22:00:00+07:00
authors: [rets-team]
tags: [status, red-alert-2, yuris-revenge, mods]
---

Three days ago Red Alert 2 ran the first frames of a skirmish. Today Red Alert 2 and Yuri's Revenge play
one through, with combat, computer opponents, superweapons, campaigns and saving.

<!-- truncate -->

## What went in

- **Fighting:** targets, shots, warheads and armor, promotions and base defenses. Mind control,
  garrisons, spies, engineers, crates, Ivan bombs, Terror Drones, carriers and Chrono Legionnaires.
- **Moving:** hovercraft, ships, jets, jump jets, tunnels, drop pods and rockets, with
  airfields that reload their planes.
- **Economy and computer players:** ore, refineries and factories; computer players that build a base,
  form teams and attack.
- **Superweapons:** the nuclear missile, lightning storm, Iron Curtain, Chronosphere and paratroopers, and
  Yuri's Revenge's force shield, Psychic Dominator, spy plane and Genetic Mutator.
- **The whole path through the game:** menus, skirmish setup, campaign choice, briefings, movies, score,
  saving and loading, random maps, game modes, and network play by IP address.

Much of this is a first version. It runs, but it is not finished, and it has not been compared with the
original beyond the first moments of a match. There is no way to try it yet; bringing it to
the browser is next.

## The jam that was not about paths

One test match on Yuri's Revenge ended with a computer player's army stuck in a narrow pass and never
attacking. It looked like a fault in finding the way. It was manners: in the original, a unit asks a
friend who stands in the way to step aside. That part was still an empty placeholder, so nobody ever
moved over. With it in place the same match goes on to the attack.

## Drawing it quickly

Tesla bolts, prism beams, radiation, explosions, flying debris and burning soldiers are now drawn. At
1024×768 a scene with 66 units and 12 aircraft takes about 1 millisecond to draw, where it took between
2 and 3 this morning. The ground is kept from one picture to the next as long as nothing on it changes,
and a test makes sure a kept picture equals a freshly drawn one.

## Vinifera, in bulk

[Mod support for Tiberian Sun](/devblog/the-first-frames-of-a-red-alert-2-match) moved just as fast.
Rocket launchers and spawned aircraft, carryalls, jump jet soldiers with rally points, hijacking, healing,
self-repair and Vinifera's own explosion rules are in. As before, every feature has its own switch, and
the classic game has all of them off.
