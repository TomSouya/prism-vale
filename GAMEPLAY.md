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

## Systems
- Movement: WASD + mouse-drag orbit (click for pointer-lock), Shift run, Space jump,
  wheel zoom; mobile joystick + jump/interact buttons.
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
