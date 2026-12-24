---
slug: red-alert-2-in-your-browser
title: Red Alert 2 in your browser, and Vinifera is ported
date: 2026-12-22T22:00:00+07:00
authors: [rets-team]
tags: [status, announcement, red-alert-2, yuris-revenge, mods]
---

import PressArt from '@site/src/components/PressArt';

Red Alert 2 and Yuri's Revenge can be tried in the browser, as an early preview. And the port of
Vinifera, the community extension for Tiberian Sun, is complete.

<!-- truncate -->

## Try it

<PressArt width="11rem" items={[{ file: 'red-alert-2/ra2-icon.png', alt: 'Command & Conquer: Red Alert 2' }]} />

Open **[rets-web.dassheep.tech](https://rets-web.dassheep.tech)**, pick Red Alert 2 or Yuri's Revenge and add
your game data. The data stays on your device, as with Tiberian Sun.

This is an early preview, not a finished game. Parts are missing, matches do not follow the original
exactly, and a game you save today may not load in a later version.

## New in both games

- The sidebar offers what your factories can really make, instead of every building there is.
- Planning mode: lay out a route with stops, then send the units along it.
- Buildings work as they should: repair depots, hospitals, armories, and vehicles that leave through the
  factory's door.
- All 62 kinds of events that a mission can wait for are in place.
- Random maps have water, rivers, lakes, cliffs, shores and bridges.
- Yuri's slave miners, damaged bridges, loading screens and score screens.

## Vinifera is ported

Vinifera 1.1.0.0 lists 432 fixes and features. 399 of them are now in reTS, 30 do not apply to a new
engine, and 3 are in only partly. They were written independently for reTS, and nobody needs to install
Vinifera itself.

In the browser there is a **Vinifera features** checkbox in Settings, with further settings for its
sidebar with tabs and its superweapon timers. It is off unless you turn it on, and the classic
game without it stays the original. Mods that rely on Vinifera are the next thing to test.

## A look under the hood

All four games have a debug overlay, opened with the key to the left of 1. It shows where each frame's
time goes, how many objects there are and which voices are playing.

## Documentation

The public [Engine Reference](https://github.com/DasSheep/reTS/wiki/Engine-Reference) gained 65 pages on how
Tiberian Sun and Firestorm behave, and every page now says where Red Alert 2 and Yuri's Revenge stand. On
this site, all four games now get the same space.
