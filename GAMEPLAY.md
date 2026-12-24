# Prism Vale — gameplay (brief)

You are a small bell-keeper crossing a pastel valley whose three great bells have
fallen silent. Ring them again before the festival of lights.

## World (one continuous map, ~240x240 m, crossed on foot or by sail-cart)
1. **Mint Meadows** (south): village, windmill, elder, first bell tower.
2. **Coral Dunes** (east): broken arches, obelisks, second bell, sail-cart track.
3. **Lavender Highlands** (north-west): terraced ruins, lagoon, third bell, summit shrine.
A cream stone route winds through all three; light pillars mark the current objective.

## Core loop / quest chain (task always visible on the quest ribbon + map)
1. Talk to Elder Wren in the village (E).
2. Gather 5 sun shards in the meadows (18 shards total to collect).
3. Ring the Meadow Bell (E at the tower rope).
4. Take the sail-cart (E to board, WASD to drive) east and ring the Dune Bell.
5. Climb to the Highlands and ring the Highland Bell.
6. Return to the shrine: festival of lights, score = shards + time, play again / free roam.

## Side discoveries
- **Starfall Hollow** (west of the village): firefly pond, glowing mushrooms that
  brighten after dusk, standing stones, pink canopy, signpost back to the route.
- **Pip the cartographer** camps by the dune arch; first talk inks all 12 moon
  petals onto the map as pink dots.
- **Moon petals**: second optional collection (12), HUD counter, saved; the
  festival card reports shards + petals.

## Systems
- Movement: WASD + mouse-drag orbit (click for pointer-lock), Shift run, Space jump,
  hold Space while falling to **glide** on the scarf (slow descent + forward sail,
  arms out, ribbon flared), wheel zoom; mobile joystick + jump/interact buttons.
- Wildlife: birds circle three thermals flapping; rabbits hop loops by burrows.
- Photo mode: F hides the HUD.
- Vehicle: sail-cart with sail, spinning wheels, faster than running, E board/leave.
- Day/night cycle (sun, sky, lamps, stars) + weather (clear / rain / drifting petals),
  keys T and R to shift them, both shown on the HUD medallion.
- Map: round minimap (zones, route, player arrow, objective) + M full map overlay.
- Collectibles: 18 sun shards, chime + particle pop, counted on HUD.
- Save: localStorage autosave (position, quest stage, shards, bells, clock); Continue
  on the title screen; New Game resets.
- Audio: WebAudio synth wind, footsteps, chimes, deep bell tolls. Mute button.
- Feedback tiers (game_feel): shard = small pop+chime; bell = medium toll+ring wave;
  festival = large fireworks. Reduced-motion disables shake/firework flashes.

## Echo Stones (side pilgrimage)

Eight singing monoliths stand across the vale — village, meadows, both
dune reaches, lagoon shore, highland terraces, Starfall Hollow and the
summit approach. Each is tuned to one note of the valley scale
(do–re–mi–sol–la–high do–high re–high mi); stand in its listening
circle and press E to strike it. The rune ring kindles, the tuning
crystal spins faster, and the HUD and map track the count. Wake all
eight and aurora ribbons unfurl over the rim mountains for the rest of
the crossing. Progress persists in the save, alongside shards, petals
and bells, and the festival tally mentions how many stones you woke.
