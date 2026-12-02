# Sefirah Castle — Reference Map

This document maps the 5 user-supplied reference sheets stored under `docs/design/references/castle/exterior/` (and mirrored in `01-overall-view/`, kept out of `public/`).

## Reference Inventory

| File | Views / Details Covered | Confidence | Notes |
| --- | --- | --- | --- |
| `exterior/reference-01-celestial-reconstruction.jpg` | Front, Back, Top, Left, Right, Bottom, Perspective + Entrance Detail | High | Nominal `50 × 40 × 35 DU` envelope, 4 secondary domes, monumental arched double bronze doors, floating foundation. |
| `exterior/reference-02-dimensioned-model-layout.jpg` | All 6 orthographic views + specification callouts | High | Width `45–55`, Depth `40–50`, Height `30–38`; Main Dome Ø `18–22`; Secondary Dome Ø `8–10`; Staircase Width `18–24`; Plinth `5–8`; Floating Island `10–15`. |
| `exterior/reference-03-all-views.jpg` | Front, Back, Top, Left, Right, Bottom orthographic views | High | Classical / Byzantine / Gothic hybrid style, symmetrical left/right wings, grey/silver/bronze palette, bottom celestial ring. |
| `exterior/reference-04-orthographic-and-details.jpg` | All 6 orthographic + Perspective + 8 Detail Close-ups | High | Confirms ribbed central dome, 4 secondary domes, balconies, fluted columns, mullioned windows, underside medallion. |
| `exterior/reference-05-views-and-closeups.jpg` | Front, Back, Left, Right, Top, Bottom + 7 close-ups | High | Confirms fluted columns with bronze capitals, twin-arched windows, circular astronomical relief medallions, craggy floating base. |

## Derived Architectural Proportions (1 Blender/Three.js unit ≈ 1m)

- **Overall Footprint**: ~50 units wide (`X: -25..25`), ~44 units deep (`Z: -22..22`), ~36 units total height (`Y: -12..+24`).
- **Floating Rock Island**: `Y: -12..0` (craggy faceted rock mass tapering downward, with an underside celestial ring at `Y ≈ -11`).
- **Main Terrace / Plinth**: `Y: 0..1.5`, surrounded by stone balustrades and corner bastions.
- **Grand Front Staircase**: Width `18` units (`X: -9..9`), projecting forward from `Z: +14` to `Z: +26`, rising from `Y: -1.5` to `Y: +2.0`.
- **Monumental Entrance Portal**: Centered at `X: 0, Z: +13.5`, arched opening ~`4.4` wide × `6.4` tall, flanked by paired fluted columns and gabled pediment.
- **Entrance Double Gates**: `Door_Left_Pivot` at `X: -2.1, Y: 2.0, Z: 13.4` and `Door_Right_Pivot` at `X: +2.1, Y: 2.0, Z: 13.4`. Each leaf is `2.1` wide × `6.0` tall, swinging inward/outward cleanly around the Y axis.
- **Main Central Dome & Drum**: Drum radius `~9.5` units (`Ø 19`), rising to `Y: 16`, crowned by ribbed dome to `Y: 23.5` and lantern/finial to `Y: 27`.
- **4 Secondary Domes**: Radius `~4.2` units (`Ø 8.4`), symmetrically placed at `(±11.5, Y, ±9.5)`.
- **Outer Corner Cupolas / Turrets**: Radius `~2.2` units at `(±18.5, Y, ±12.5)` and flanking colonnade wings.

## Unknowns / Conservative Assumptions (Interior Grand Hall)

- None of the 5 sheets show an interior cutaway of the Grand Hall.
- **Conservative Assumption**: The interior Grand Hall is modeled as the direct structural counterpart of the exterior:
  - Vast octagonal/cruciform stone hall (`X: -20..20, Z: -18..14, Y: 2..22`) directly beneath the Main Central Dome (`Ø 19`) and drum.
  - Coffered/ribbed interior dome overhead with a pale-blue celestial oculus.
  - 8 monumental fluted stone pillars supporting pointed/Byzantine arches and upper side galleries/balconies.
  - Unlabelled, non-interactive architectural doorways in the side/rear bays.
  - A central raised stone dais & ceremonial staircase at the far north end (`Z: -12..-6`) as the resting camera focal point.
