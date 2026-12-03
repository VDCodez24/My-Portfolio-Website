# Website Architecture — The Grand Archive

## Current Implemented Baseline
- `/` (`src/app/page.tsx`) -> `IntroExperience.tsx` (3D Sefirah Castle, Celestial Threshold, 4.6s smoke & quote transition, 3D Grand Hall reveal).
- Dependencies: `next` 16.4.6, `react` 19, `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `tailwindcss` v4.

## Target Architecture (Steps 1–12)
- **Grand Atrium**: Main scrollable internal homepage (7 sections) + accessible Chamber Directory.
- **9 Chamber Routes**: Direct non-linear access to every chamber + persistent global navigation back to Grand Atrium + active chamber indicator.
- **Shared Structured Knowledge Source**: Single TypeScript data layer (`profile`, `education`, `skills`, `projects`, `experience`, `hackathons`, `achievements`, `certifications`, `links`, `proofs`, `site-map`, `faq`) consumed by both UI pages and the planned **Ask Vanshaj** AI assistant.
- **Security**: Server-only API keys (`GROQ_API_KEY` / `GEMINI_API_KEY` when implemented), rate-limiting, input validation, and trusted evidence-ID resolution (never render raw LLM URLs).
