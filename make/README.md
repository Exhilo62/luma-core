# How this website is made
Plain HTML, CSS and JavaScript. Nothing to install; GitHub Pages serves the folder as it is.

- `js/data.js`: packs, checksums, news, videos, other creators' packs. Change it and you're done.
- `make/pages.py`: writes every `.html` page (menu, footer, words). Run `python make/pages.py` after changing it or a `make/*_body.html`. Raise `V` in it when css or js changed.
- `css/luma.css`: colors, shapes, light and dark.

## Comparing a pack
The "before" picture has to be the game as it is on its own system: its own resolution, no filter, no pack. `NOT_STOCK` in `make/pages.py` holds the ones that aren't.

## Before every push
Run `python make/release.py`. It renews the download counter, version, date and file sizes of the Dragon Quest XI English Patch that the page shows when GitHub doesn't answer.

## A new screenshot
`python make/shot.py SOURCE.png img/apps/name.webp WIDTH` puts it on the site in its true colors. `make/check.py` finds pictures that lost them.

## A new video
Put the `.mp4` in `video/` with a `.webp` poster and write both names into its line under `videos` (or `trailer`) in `js/data.js`. Its card, and the chip on the features page, turn into a play button by themselves.

## The Luma Shop page
`python make/shoplist.py PATH_TO_THE_APP BRANCH` reads the names, makers, numbers, kinds and colors from the app and from the two companion lists, and writes `make/shop.json`. `make/shop.py` holds the page and its examples; `python make/pages.py` writes it.

## A sign changed in the app
`python make/signs.py` puts the new signs (Wi-Fi wherever it stands: `make/wifi.py`, and L1 R1 L2 R2 L3 R3 on Home: `make/buttons.py`) over the old ones in every picture and clip. It can run again after new screenshots; `make/check.py` says when it has to. It looks into the films too when ffmpeg is on the PATH.
