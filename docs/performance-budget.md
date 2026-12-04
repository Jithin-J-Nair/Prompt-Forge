# Performance & accessibility budget

PromptForge’s public marketing surface (home hero, showcase, playground) is built with the same constraints award-tier specs demand. This document is the budget the live demo targets.

## Goals

| Surface | Target |
| --- | --- |
| Lighthouse desktop Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse Best Practices / SEO | ≥ 95 |
| Hero frame budget (mid GPU) | ~60fps while visible |
| JS for first paint | Keep three.js / R3F off the critical path |

## WebGL hero rules

1. **Lazy-load** — `@react-three/fiber` and the hero canvas load via `next/dynamic` with `ssr: false`. The first paint is DOM + CSS fallback.
2. **DPR clamp** — Canvas `dpr={[1, 1.5]}` so high-DPI screens do not pay 3× pixel cost.
3. **Pause off-screen** — `IntersectionObserver` sets R3F `frameloop` to `"never"` when the hero leaves the viewport.
4. **No-WebGL fallback** — If context creation fails, a static CSS blueprint/ember field renders instead. Canvas stays `aria-hidden`.
5. **`prefers-reduced-motion`** — Framer / CSS entrances collapse; the hero uses the static fallback (no continuous shader time).
6. **Shader cost** — One full-screen plane, custom GLSL, no post stack, no shadows, no GLTF on the marketing hero.

## Motion & interaction

- Page route transitions use Framer Motion and no-op under reduced motion.
- Magnetic CTA pull is pointer-only and disabled under reduced motion.
- Typed brief→prompt demo types instantly (full text) when reduced motion is requested.

## Runtime network policy

- No analytics, telemetry, or third-party trackers.
- Fonts are self-hosted via `next/font` at build time (not hotlinked at runtime).
- `three` / R3F are bundled dependencies, not CDN scripts.
- Forge APIs call the in-process engine only. Optional `DATABASE_URL` is never required for the playground.

## Deploy

`npm run build` must succeed with **zero** environment variables. `vercel.json` uses the Next.js framework preset. Optional Postgres improves library durability only.
