# Sefirah Castle 3D Model Specification

## Coordinate System & Scale
- **Units**: 1 unit = 1 meter (Y-up in Three.js / glTF).
- **Castle Footprint**: ~50 units wide (`X: -25..25`), ~44 units deep (`Z: -22..22`), ~36 units total height (`Y: -12..+27`).

## Required Named Objects / Pivots
The web application (`src/features/world/components/CastleModel.tsx` & `DoorRig.tsx`) binds to these exact node names in `public/models/castle/castle.glb`:
- `CastleRoot` — Top-level parent empty for the entire castle.
- `Exterior_Architecture` — Main terrace, colonnaded wings, central drum, main dome, 4 secondary domes, corner cupolas, front staircase, and floating rock island.
- `Door_Left_Pivot` — Left gate hinge empty at `(-2.1, 2.0, 13.4)` (rotation around `Y` axis: `0` closed → `-1.85 rad` open).
- `Door_Right_Pivot` — Right gate hinge empty at `(+2.1, 2.0, 13.4)` (rotation around `Y` axis: `0` closed → `+1.85 rad` open).
- `Door_Left_Mesh` / `Door_Right_Mesh` — Clickable gate meshes parented under their respective pivots.
- `GrandHallRoot` — Interior Grand Hall geometry (checkered/celestial stone floor, 8 fluted pillars, ribbed arches, coffered dome with oculus, side galleries, unlabelled architectural doorways, and raised north dais/staircase).
- `GrandHall_Entry_Target` — Empty marker inside the Grand Hall (`(0, 4.6, -2.5)`) representing the resting camera target/look-at reference.

## Export Settings (glTF 2.0 / GLB)
- Format: `.glb` (Binary glTF 2.0)
- Apply modifiers, Y-up (`export_yup=True`), include normals and materials, Draco compression disabled or standard mesh compression for fast decode without external WASM decoder dependency.
