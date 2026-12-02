# Implementation Log — Prompt 1 (Sefirah Castle Entrance & Grand Hall)

## Scope & Checkpoint
- **Milestone**: Prompt 1 only — Exterior 3D Sefirah Castle, clickable 3D entrance gates + accessible HTML `CLICK TO ENTER` button, coordinated ~5s entrance sequence (gates swing open, camera travels through threshold, layered grey mist, random temporary quote, quote fade, mist dissipation), and fully revealed 3D Grand Hall interior.
- **Deferred to Prompt 2**: Inner portfolio UI, navigation, project galleries, skills, certifications, timelines, contact form, social links, resume access, and doorway destinations.
- **Git Checkpoint**: Initialized empty repository (`git init`) at project start before scaffolding.

## Architectural Decisions
1. **Reference-Driven 3D Asset Pipeline (Blender 5.3 -> GLB + Procedural Fallback)**:
   - User supplied 5 comprehensive multi-view Sefirah Castle reference sheets (`docs/design/references/castle/01-overall-view/`).
   - Modular Blender Python scripts in `workbench/blender/castle/scripts/` generate `workbench/blender/castle/source/castle-master.blend` and export `public/models/castle/castle.glb`.
   - `CastleModel.tsx` loads `castle.glb` via `@react-three/drei`'s `useGLTF` and binds directly to named pivots (`Door_Left_Pivot`, `Door_Right_Pivot`, `GrandHall_Entry_Target`). A procedural fallback (`ProceduralCastleFallback.tsx`) is preserved in case the GLB fails to load.
2. **Single Master Entrance Controller**:
   - `useIntroSequence` + GSAP timeline in `src/features/intro/` owns the entire ~5.0s sequence (`idle -> entering -> revealed`), preventing double-triggers and drift between door rotation, camera spline, fog density/opacity, and quote fade.
   - `prefers-reduced-motion` is respected with a short accessible dissolve directly to the Grand Hall.
   - `Skip Intro` is always available during the transition and jumps cleanly to the `revealed` state.
3. **Quote System**:
   - `src/content/quotes.ts` stores the 18 temporary placeholder quotes and exports `chooseRandomQuote(previousQuote?)`, invoked only on client interaction to avoid hydration mismatches.

## Environment & Versions
- Node.js: `v26.13.1`
- npm: `11.20.0`
- Blender: `5.3` (`C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`)
- Next.js App Router + TypeScript + React Three Fiber + Drei + GSAP

## Verification Log
- `Blender 5.3` headless build (`workbench/blender/castle/scripts/build_castle.py`): **Passed** — saved `workbench/blender/castle/source/castle-master.blend` and exported `public/models/castle/castle.glb` (1,492,288 bytes).
- `npm run typecheck` (`tsc --noEmit`): **Passed** (0 errors).
- `npm run lint` (`eslint .`): **Passed** (0 errors, 0 warnings).
- `npm run build` (`next build`): **Passed** (static prerender of `/` and `/_not-found`).
- **Known limitation / unrun check**: Interactive WebGL visual/pointer/keyboard verification in a live browser window was not executed in this headless terminal session; user should run `npm run dev` and inspect the 3D exterior, gate click/Enter, 5s transition, and Grand Hall orbit view in a browser.
