---
title: Roadmap
description: What reTS is building, from the classic games to Modern mode.
---

import PressArt from '@site/src/components/PressArt';

# Roadmap

reTS brings back the classic games on one engine. Modern mode started in December 2026 and grows beside them.

## 1. Classic Tiberian Sun and Firestorm (playable)

<PressArt width="14rem" stack items={[{ file: 'tiberian-sun/ts-logo.png', alt: 'Command & Conquer: Tiberian Sun' }, { file: 'tiberian-sun/firestorm-logo.png', alt: 'Command & Conquer: Tiberian Sun Firestorm' }]} />

The original games, reproduced exactly: rules, timing, drawing, sound and interface. Tiberian Sun and
Firestorm stay separate profiles, because they really do differ. The whole game is playable, from the
menus through skirmish and both campaigns, including in a [browser](https://rets-web.dassheep.tech).
Network games and mods work too. What is left is the last differences in long games with the original. See
[Status](/status).

<div style={{ clear: "both" }} />

## 2. Classic Red Alert 2 and Yuri's Revenge (now)

<PressArt width="14rem" stack items={[{ file: 'red-alert-2/ra2-icon.png', alt: 'Command & Conquer: Red Alert 2' }, { file: 'red-alert-2/yr-logo.png', alt: "Command & Conquer: Yuri's Revenge" }]} />

The same engine with the RA2 and YR profiles. Shared behavior stays shared, and real differences
between the games are kept. Work started in December 2026 and is the main focus now. Maps, units, the sidebar,
skirmish, the campaigns, co-operative missions, movies, saving and network play already run, and an early preview is in the
[browser](https://rets-web.dassheep.tech).
The parts still missing are being added while it is checked against the original frame by frame, as for
Tiberian Sun. See [Status](/status) for what runs and what is left.

<div style={{ clear: "both" }} />

## 3. Modern mode (started, in preview)

A second way to play on the same rules, maps and art, built for current hardware. A preview for Tiberian Sun and
Firestorm is in the [browser](https://rets-web.dassheep.tech): new menus over a live battle, skirmishes on a new
simulation, and controls for thumbs. What it aims at:

- maps with no fixed size limit, starting at about ten times the largest original map area;
- up to 128 human and computer players;
- simulation spread across CPU cores, and a GPU renderer;
- its own mods, with rules in layers and scripts that run in a sandbox;
- menus and controls for mouse, touch and controller;
- Modern games do not need to match the original frame for frame, and do not use original saves or
  network play.

Of these, the simulation, the renderer and the touch controls run today, unfinished. Large maps, 128 players, network
play and Red Alert 2 are still ahead. [Status](/status) lists what is there.

## Later

- Community extensions for Yuri's Revenge mods, such as Ares and Phobos. Vinifera, for Tiberian Sun, is already ported.
- A map editor and asset tools built on the engine.
