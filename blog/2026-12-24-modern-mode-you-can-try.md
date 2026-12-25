---
slug: modern-mode-you-can-try
title: Modern mode you can try, and mods
date: 2026-12-24T22:00:00+07:00
authors: [rets-team]
tags: [status, announcement, modern-mode, mods, multiplayer, red-alert-2, yuris-revenge]
---

The start page of the browser version has a Classic and Modern switch, and Modern now leads somewhere. The same page
can add mods for Tiberian Sun and Firestorm.

<!-- truncate -->

## Try Modern

On **[rets-web.dassheep.tech](https://rets-web.dassheep.tech)**, pick Tiberian Sun or Firestorm and
choose **Modern**. It is a preview:

- **New menus** over a live battle, with new pages for pausing, loading and the score.
- **Skirmishes on the new simulation**, drawn by the graphics card. Computer players plan their bases and send
  teams, and cloaking, crushing, fire, sonic waves and railguns work. Aircraft that return
  to reload, superweapons and transports are among what is missing.
- **Controls for thumbs** on phones and tablets. The battlefield has the whole screen, and the buttons sit where
  your thumbs are. For now this screen plays on the classic engine, and it still needs trying on real phones.

![The Modern touch screen in a Tiberian Sun skirmish: groups and selection at the lower left, orders in the middle, the build list at the right](/img/blog/modern-touch-gdi.jpg)

Campaigns, saved games and network games still run on the classic engine in either mode. Red Alert 2 and Yuri's
Revenge have only the classic mode so far.

## New art, in the old style

![A skirmish page drawn with the new interface art in Tiberian Sun's style](/img/blog/modern-skirmish-page-art.jpg)

The original menus were drawn for 640×480. The modern ones use new vector art in the style of each game, sharp at any
size. The picture shows a sample page. Parts for GDI, Nod, the Allies, the Soviets and Yuri are drawn; the Red Alert 2
set will be refined further.

## How close is Modern?

Modern mode need not match the original frame by frame, but it should play like it. So there is now a test for that: it
runs the same trials in both modes, such as driving, shooting, building, harvesting and whole matches, and
compares the numbers. The first run found 493 of 5,545 numbers different. After a day of corrections it is
126 of 5,872, and 76 of those belong to things that are not built yet. Prices, build times and starting positions agree.

## Mods

The start page has a **Mods** section for Tiberian Sun and Firestorm. Add a mod from an archive, or
download a listed one, which comes from its author's own server; reTS hosts no mods. Programs inside a mod are never run.
What a mod needs from Vinifera, or from ts-patches, the community's collection of changes to the original
program, is done by reTS itself:

- Seventeen matches with Vinifera's features, two of them with the files of large mods, are the same as with the
  real Vinifera on every one of 103,230 frames.
- Every change in ts-patches that applies to reTS is ported.

One large mod has been downloaded and started in the browser and in the Android and iOS simulators. If a mod needs something
reTS does not have, the page says so. Red Alert 2 mods can be added but not played yet.

## Internet games and the World Domination Tour

The **Internet** menu of Tiberian Sun and Firestorm works again, in the browser too. It leads to a login, a lobby and a
game, on a server made for reTS. So far it has been tried with two players on one machine.

Firestorm's online campaign is back with it. In the World Domination Tour, GDI and Nod players fight over the
territories of North America, and each battle moves the front. There is one turn a day.

## Red Alert 2 and Yuri's Revenge

This was the largest day of work on them so far. New today:

- fog of war, and watching a network game after a defeat or from the start;
- co-operative campaigns through to their final score;
- sounds, announcer lines and music that follow the battle;
- computer players that build walls, upgrades and shipyards, and aim their superweapons as the original does;
- the harvester truce, tunnels, spies in disguise and vehicle thieves;
- every menu page laid out as in the original.

Matches agree with the original for between 105 and 126 frames now, on four test maps for each game, up from about 55.
On the [status page](/status) the share of ported code jumps from 30% to 51%. More than half of that jump is
sorting: some 2,000 routines turned out not to be needed, such as code for old serial cables or for the
original online service, and no longer count.

## Seeing what the game thinks

![The debug view in Tiberian Sun: computer players' teams, money, power and planned buildings over the battlefield](/img/blog/debug-view-computer-players.jpg)

The debug overlay has grown into a view of everything the game does not show: orders, weapon ranges, paths, blocked
units, and what each computer player plans. It works in all four games, with the key to the left of 1.

## Faster again

Drawing a six-player Tiberian Sun match and moving the view in Red Alert 2 each take less than half the time they did. On a
fast PC the classic games now draw a 1920×1080 picture in 0.4 to 1.6 milliseconds. Every one of
these changes was checked to leave the game and the picture exactly the same.
