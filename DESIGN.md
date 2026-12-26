# Prism Vale — DESIGN.md

## Style master
- **//22 ustwo Monument Valley** (isometric pastel architecture, impossible-geometry ruins,
  soft shadows, quiet geometry) adapted to a third-person open world, with a small
  //30 thatgamecompany accent: a lone traveller, scarf ribbon, light beacons as guidance.
  Ratio 8:2. Only abstract parameters borrowed; all names, places and assets original.
- ui_design routing: Job=new game, Surface=desktop+mobile web game, lead=frontend-design
  direction, support=game_ui_ux layout + game_feel feedback. Style scored against
  //30 (too close to the fishing game's dawn lake), //44 voxel (rejected: blocky),
  //01 Nintendo (bright but generic); //22 won on screenshot identity + pastel fit.

## Tokens
- Mint meadow `#9FD8B4`, deep teal `#1F6F6B`, coral dune `#F2A488`, bell coral `#E4572E`,
  lavender highland `#B7A6D9`, cream stone `#F6EBD8`, ink `#243B3A`, sun shard `#FFC94D`.
- One material language: matte clay/stone, flat-shaded low-poly, soft hemisphere light,
  one directional sun with soft shadows. No gradients-as-decoration in UI, no neon.
- Type: rounded humanist sans stack (`ui-rounded`, system-ui), letterspaced small caps
  for labels, big soft title. HUD = cream stone plaques with 18px radius and teal ink,
  a round map medallion, a quest ribbon along the bottom, a compass strip on top.
  Diegetic first: quest markers are light pillars in the world, bells are landmarks.

## Difference vs previous entries (4/4)
- Composition: wide third-person valley panorama vs Border Inspector's flat documents,
  Dawnlight Angler's side-on lake, Lantern Maze's dark first-person corridor.
- Palette: mint/coral/lavender pastel daylight vs 1-bit paper, dawn amber, lantern dark.
- HUD form: round map medallion + bottom quest ribbon + compass vs archive ledger,
  top capsule, minimap-in-dark.
- Type: rounded sans vs typewriter monospace / serif dawn / plain sans.

## BGM asset — "Lanterns Over Prism Vale" (original, composed for this game)
- Form: 8-bar seamless loop, 72 BPM, C major pentatonic (C D E G A), progression
  C – Am – F – G (two bars each). Bar 8 resolves onto bar 1, so the loop has no seam.
  WebAudio synthesis only; no audio files, works offline in the single HTML page.
- Melody (music-box pluck, eighth-notes, `·` = rest), note names:
  1. (C)  C5 · E5 · G5 E5 D5 ·
  2. (C)  C5 · A4 · C5 · · ·
  3. (Am) A4 · C5 · E5 C5 A4 ·
  4. (Am) G4 · A4 · C5 · · ·
  5. (F)  A4 · C5 · D5 C5 A4 G4
  6. (F)  A4 · · · G4 · E4 ·
  7. (G)  G4 · A4 · D5 · E5 D5
  8. (G)  C5 · D5 · C5 · · ·  → loops to bar 1
- Layers (adaptive, intensity eases with ~2.5 s crossfade, never jump-cuts):
  pad triad swell each bar + bass root/fifth (always); composed melody (brighter
  by day, gentler at night); high sparkle arpeggio (wakes at night, while gliding,
  and at the festival); soft shaker ticks (gliding / sail-cart). Targets:
  day explore 0.52, night explore ~0.36, cart 0.68, glide 0.82, festival 1.0.
- Mix: peak layer gains stay well under bell/chime sound effects. **N** mutes
  BGM + sound; HUD Sky line shows `♪ BGM on/off (N)`.

## Bans
- No pure colour-block character: traveller is a lathe-turned teardrop body with scarf
  ribbon, swinging arms and squash-and-stretch steps.
- No sunset-orange hero shot (fishing game owns that), no dark scene, no dense HUD,
  no blue tap highlight, touch targets >= 44px, safe-area insets, reduced-motion respect.
