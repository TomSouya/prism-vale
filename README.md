# prism-vale

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/TomSouya/prism-vale/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/TomSouya/prism-vale/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**Prism Vale — The Three Bells** is a tiny pastel open world in one offline HTML file.
You are a bell-keeper crossing a valley whose three great bells have fallen silent:
Mint Meadows village with its windmill, the Coral Dunes and their broken arches, and the
Lavender Highlands terraces above a lagoon — all connected by a cream stone route and
golden light pillars. Talk to Elder Wren, gather sun shards, ring the three landmark
bells in order, and light the summit shrine festival. Travel on foot, board the
sail-cart for the long eastern road, or jump and hold Space to glide on your scarf.
Off the route lies Starfall Hollow, a firefly pond ringed by glowing mushrooms and
standing stones; Pip the cartographer camps in the dunes and will ink all 12 moon
petals onto your map. Five wind rings hang over the vale on columns of rising air —
jump beneath one, hold Space, and the updraft spirals your scarf through the hoop.
The rainbow Prism Arch gates the road where the meadows give way to the lagoon, a
golden beacon pillar always stands over your current quest target (with its distance
on the quest ribbon), flower drifts colour the village green, and a haloed sun disc
crosses the sky and cools into the moon after dusk. Birds circle the thermals and
rabbits hop by their burrows.
A round minimap and full map, a compass strip, a day/night cycle with lamps and stars,
rain and drifting-petal weather, 18 sun shards, 12 moon petals, a photo mode (F),
localStorage autosave, and synthesized WebAudio chimes and bell tolls are all included.
Three.js is embedded; the page makes no network requests.

## Run it

```sh
node serve.ts  # then open http://localhost:8080
# or just open game/index.html in a desktop browser
# rebuild the single file after editing game-src.html:
node build.mjs
```

## Controls

- **W A S D** move, **Shift** run, **Space** jump — hold Space while falling to glide; glide inside a wind ring's updraft to ride it up through the hoop
- **Mouse** drag to look (double-click for pointer lock), **wheel** zoom
- **E** talk / ring a bell / board or leave the sail-cart
- **M** full map, **T** advance time, **R** change weather, **F** photo mode, **N** mute
- Touch: left joystick, JUMP / USE buttons

An entry for make.fun's "Make the best open world game" bounty.
