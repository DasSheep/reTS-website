---
title: FAQ
description: Can I play reTS, what do I need, and what it is not.
---

import PressArt from '@site/src/components/PressArt';

# FAQ

## Can I play it?

**Tiberian Sun and Firestorm:** yes, in your browser at
[rets-web.dassheep.tech](https://rets-web.dassheep.tech): skirmish, both campaigns, saving and random
maps, and network play. You add your own game data once.

**Red Alert 2 and Yuri's Revenge:** as an early preview, on the same page. Skirmish and the campaigns run, but
some parts are missing and you should expect rough edges.

There is no desktop download yet; the [devblog](/devblog) will announce it. See [For players](https://github.com/DasSheep/reTS/wiki/For-players).

## What will I need?

<PressArt width="12rem" stack items={[{ file: 'tiberian-sun/ts-logo.png', alt: 'Command & Conquer: Tiberian Sun' }, { file: 'red-alert-2/ra2-icon.png', alt: 'Command & Conquer: Red Alert 2' }]} />

Your own copy of the game data. reTS ships no game files of any kind: no art, sound, music, video,
maps or rules. Tiberian Sun and Firestorm were made freeware by EA in 2010; Red Alert 2 and Yuri's
Revenge are sold in the Command & Conquer collections.

## Is this a remake or a remaster?

No. reTS is a new engine that runs the original games as they were, with the original art and
rules from your own installation. It does not change how the games look or play. Modern
mode, now in preview, is a separate option beside it.

## How faithful is it?

That is the main goal. The simulation is checked against the original game by recording the same
match in both and comparing the full game state on every frame. Drawing is checked pixel by pixel.
Known quirks of the original that affect gameplay are kept.

## Will Red Alert 2 and Yuri's Revenge work?

Yes, on the same engine, and they are the main focus now. Skirmish, the campaigns, saving and network
play run in the engine, and an early preview is in the browser, but some parts are missing and longer matches can still
differ from the original. The [status page](/status) lists what runs and what is left.

## Will my mods work?

For Tiberian Sun and Firestorm, many should: the browser version has a **Mods** section where you add a mod from an archive or
download a listed one. Mods that change data files work, and so do the features of Vinifera 1.1.0.0 and ts-patches, which
reTS has built in. reTS says so when a mod needs something it does not have. Few mods have been tried so far.

Red Alert 2 and Yuri's Revenge mods do not run yet. Support for Ares and Phobos is planned.

## Will it play online with the original game?

Classic mode follows the original's game rules, but online play against the
original game is not a current goal. reTS players meet on reTS's own server. Modern mode will have its own network play.

## Is the source code available?

Not yet. The engine source will be published in the project's
[GitHub repository](https://github.com/DasSheep/reTS); the [devblog](/devblog) will announce it.

## Is this affiliated with Westwood or EA?

No. reTS is an independent fan project. The games were created by Westwood Studios and
published by EA, which owns the series today. See the [credits](/credits) and the
[legal notice](/legal).
