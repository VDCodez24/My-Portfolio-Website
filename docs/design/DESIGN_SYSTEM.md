# Design System — Sefirah Castle (Prompt 1)

## Color Palette
- **Void** (`#090D13` / `#0B0F14`): Deep nocturnal sky and scene background.
- **Slate** (`#202832`): Primary structural stone and UI surface base.
- **Steel** (`#65717D`): Secondary stone trim, muted borders, and architectural ribs.
- **Silver** (`#B7C1CB`): Highlights, metallic trim, and secondary typography.
- **Frost** (`#D9DCE2`): Primary display & body text, high-contrast UI labels.
- **Muted Ice-Blue** (`#8BA9C6`): Subtle window/oculus glow, focus rings, and celestial accents.
- **Aged Bronze** (`#9C8258`): Gate relief and column capital accents (from Sefirah reference sheets).

## Typography
- **Display Serif**: `Cinzel` (loaded via `next/font/google` with `Georgia, serif` fallback).
- **Body Sans**: `Inter` (loaded via `next/font/google` with `system-ui, sans-serif` fallback).

## Motion & Accessibility
- Slow, deliberate easing (`power2.inOut` / `sine.inOut`).
- Full `prefers-reduced-motion` support (skips camera travel/fog sweep in favor of a brief dissolve).
- Keyboard-accessible `CLICK TO ENTER` and `Skip Intro` controls with visible `#8BA9C6` focus outlines.
