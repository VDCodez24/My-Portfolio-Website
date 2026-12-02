# Project Architecture (Prompt 1)

## Ownership Boundaries
- `src/features/intro/` — Entrance state machine (`idle | entering | revealed`), GSAP master timeline, `CLICK TO ENTER` / `Skip Intro` / temporary `Replay Entrance` HTML overlays, layered grey fog transition, and quote reveal.
- `src/features/world/` — React Three Fiber `<Canvas>` (`WorldCanvas.tsx`), Sefirah Castle GLB loader & procedural fallback (`CastleModel.tsx`), hinged 3D entrance gates (`DoorRig.tsx`), camera spline & idle parallax (`WorldCamera.tsx`), lighting & atmosphere (`WorldLighting.tsx`), and Grand Hall interior (`GrandHallScene.tsx`).
- `src/content/quotes.ts` — Single source of truth for the 18 temporary placeholder quotes and `chooseRandomQuote()`.
- `src/config/intro.config.ts` — Centralized timings, camera keyframes, door angles, model paths, and quality presets.
- `workbench/blender/castle/` — Modular Blender Python generators, `.blend` master file, and GLB exporter (never served by Next.js).
- `public/models/castle/` — Web-ready `castle.glb` runtime asset.

## Prompt 2 Extension Points
- `IntroPhase === 'revealed'` in `src/features/intro/types/intro.types.ts` is the clean handoff point where Prompt 2 will mount portfolio navigation/UI over the Grand Hall.
- `GrandHallScene.tsx` renders the unpopulated 3D Grand Hall and can accept future interactive hotspots or HTML overlay triggers without modifying the entrance sequence.
