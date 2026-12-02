# Sefirah Castle — 3D Portfolio Entrance & Grand Hall (Prompt 1)

Interactive 3D architectural entrance to **Sefirah Castle**, built with Next.js App Router, TypeScript, React Three Fiber, Drei, GSAP, and Blender 5.3.

## Quick Start

```bash
npm install
npm run dev
```

## Validation Commands

```bash
npm run typecheck
npm run lint
npm run build
```

## Regenerating the 3D Castle Asset (Blender 5.3)

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b -P "workbench\blender\castle\scripts\build_castle.py"
```

This saves the editable master scene at `workbench/blender/castle/source/castle-master.blend` and exports the runtime asset to `public/models/castle/castle.glb`.
