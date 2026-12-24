---
slug: modern-mode-begins
title: Modern mode begins
date: 2026-12-23T22:00:00+07:00
authors: [rets-team]
tags: [status, modern-mode, multiplayer, red-alert-2, yuris-revenge]
---

Modern mode was planned to wait until all four classic games are done. It has started now, beside them. Also today:
network games in the browser, and Red Alert 2 matching the original for twice as long.

<!-- truncate -->

## Why now

The classic mode reproduces the original games and does not change. Modern mode is the second way to
play, for current hardware, and it has parts that do not depend on the Red Alert 2 work: a new
simulation, a renderer for the graphics card, new menus and touch controls. Those can grow while the
classic side is being finished, so the [roadmap](/roadmap) now runs both side by side.

## A new simulation

The new core runs units of Tiberian Sun and Red Alert 2 in one world. Units decide at the same time,
on all processor cores, from the world as it was at the start of the step, and the results are then
put together in a fixed order. The outcome is the same on one core or many, which is what later
makes network games and replays possible.

By this evening it had the original maps with their slopes, bridges and tunnels, ore and harvesters,
power, production and building, and it plays a simple match on a real map with the original art. Mods are
part of the design from the first day: extra rules files in layers, and scripts that run in a sandbox.

## A battle behind the menu

![A computer players' battle on a snow map, drawn by the graphics card for the menu's background](/img/blog/menu-battle-tunnel.jpg)

The new menus will have a live battle behind them: computer players fight a real match, and a camera looks for
the action. A base takes a while to build, so the scene starts when the fighting does, and it looks five
seconds ahead to make sure that the fight goes on.

This is also the first use of the new renderer in a live game. It was compared with the classic
picture until terrain and vehicles came out the same. In Chrome on one test PC it drew 67 to 74 pictures
a second at 1920×1080, where the classic way drew about 50. In a small window the classic way was still
ahead, 99 to about 85.

## Network games in the browser

Browsers can now play Tiberian Sun and Firestorm network matches, through the relay
server: open the game's local network menu on both sides, and they find each other as if they were on one
network. Matches have been tried between two browsers on one machine; three or
more players, and players in different homes, have not been tried yet.

## Twice as far with the original

For Red Alert 2 and Yuri's Revenge the original's sum of the whole match now agrees with ours for about
55 frames, where it was 27 yesterday. That is still only the opening, but every step uncovers rules that matter later.

The largest find had been there since the first day of combat: weapon speeds were read with the wrong
formula, so every shell and missile flew about six and a half times too slowly. Anti-air defenses also ignored
flying vehicles and soldiers, so Kirovs and Rocketeers had an easy life. Both are fixed.

Tiberian Sun's recheck is close to its end. Three of eight long skirmishes, about 60,000 frames each, now match
to the last frame, and the other five match for more than 51,000.

## Phones and Macs

The Android, iPhone, iPad and Mac apps build and start all four games in simulators and on a Mac.
They have not been tried on a real phone, and there is no download yet.
