---
slug: smaller-installs
title: Smaller installs, with the films converted
date: 2026-12-19T22:00:00+07:00
authors: [rets-team]
tags: [status, performance]
---

More than half of a Tiberian Sun install is films. Setup can now convert them to a modern format, which
shrinks Tiberian Sun and Firestorm to a little over a third of their size and Red Alert 2 and Yuri's Revenge to
well under two thirds.

<!-- truncate -->

## What is converted

The original films use formats from around 2000. After adding your game data, setup converts them to
AV1, on your own device and from your own files. The converted film takes the original's place under the
same name, so the game, and any mod that replaces a film, finds it as before. Each film is checked after
conversion. A checkbox in setup keeps the originals if you would rather have them.

| Whole install | As shipped | Converted on a desktop |
|---|---|---|
| Tiberian Sun and Firestorm | 1,822 MB | 672 MB |
| Red Alert 2 and Yuri's Revenge | 1,979 MB | 1,191 MB |

The browser does the same with its own video encoder, which makes somewhat larger files: Tiberian Sun's
and Firestorm's archives went from 1,610 to 735 MiB there.

## The sounds stay as they are

The first version converted voices, effects and music too. They were then compared with the originals by
measurement. No setting was both smaller than what the game ships and clearly indistinguishable from
it, and lossless versions were two to nearly three times larger. So quality won: every sound and piece of
music stays exactly as shipped. Only the films' own soundtracks are converted along with the pictures.

## Ten times faster

Converting a Firestorm install took almost 15 minutes on a fast Windows PC. The encoder turned out to be
compiled without optimization. With that fixed the same install takes about 80 seconds, and the converted
archives are the same down to the last byte.

## No late pictures

Films are now decoded a little ahead of the clock on a thread of their own. In Chrome, the longest Red
Alert 2 film used to show 54 pictures late and the longest Tiberian Sun film 5. Both now show none.

## Small things

- The mouse wheel scrolls the building pictures in Tiberian Sun's sidebar. The original had no use for a wheel.
- Zooming in with two fingers no longer stretches the battlefield on a phone held upright.
- On Apple and Android devices the classic battle screen fills the window, as it does on the web.
