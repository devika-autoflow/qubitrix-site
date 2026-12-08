# QUBITRIX: qubitrix-site

Cinematic single-page journey + subpages for qubitrixai.com. Vite + React 18 + TS +
Tailwind v4 + GSAP/ScrollTrigger + Lenis + three.js (one persistent particle
canvas). Deploys to Netlify (user pushes to git).

## Identity: "Obsidian Instrument / Qubitrix OS"
- 90% monochrome: obsidian base (`--color-obsidian-0/1/2`), silver text, metallic gradient display headlines (`.metal-text`).
- Energy accents ONLY volt `#7C6BFF` + plasma `#3EE0F0`; glow is a shadow, never a fill; max one aurora-gradient element per viewport.
- Type: Clash Display (display), Inter (body), JetBrains Mono (HUD labels via `.hud-label`).
- Copy rules: headlines ≤ 8 words, no emoji, no exclamation marks, ALL text lives in `src/content/`; components never hardcode copy.
- Brand says QUBITRIX everywhere. Quantum = metaphor/ambition, never a hardware claim. No fabricated stats or clients.

## Architecture invariants
- ONE WebGL canvas (`scenes/canvas/SceneManager.ts`), driven by `getScene().setProgress(0..7)` from ScrollTriggers in `pages/Home.tsx`. User decision: the Q assembles in Hero, dissolves ONCE into an ambient floating particle field and stays that shape; `setProgress` past 1.0 only drives a slow per-section colour-tint drift (no more shape morphs, no orbital/black-hole/starfield/aurora shapes).
- Pins ONLY on Hero, Lab (desktop), Contact-adjacent moments. Everything else = natural scroll + `[data-reveal]` (`lib/useReveal.ts`). Never add more pins (user decision).
- Motion split (user decision): GSAP + ScrollTrigger owns the canvas journey and section pins; framer-motion owns UI micro-interactions, overlays, nav and scroll-linked reveal/parallax. Never animate one element with both. DOM animates `transform`/`opacity` only.
- Scroll animation stays LIGHT: no scroll-jacking beyond existing pins, no heavy blur/filter animation, no layout-thrashing listeners. If an effect drops frames on mobile emulation, cut it.
- No auth, no login popups, the site never interrupts the visitor.
- Secrets: AI keys live in `netlify/functions/` env only. Anything `VITE_`-prefixed is public.

## Finding things
- `CODE_MAP.md` (repo root) is this project's index (it does the NAVIGATION.md job), routed by request type ("change copy" → §1, "icon" → §4, "booking" → §5…). Read it first; don't scan files one by one.
- Update it in the same task when a file is added, deleted, renamed or changes responsibility.
- Copy changes are content changes: check `src/content/` first.

## Skills (only what the task needs)
- `.claude/skills/frontend-design/SKILL.md`: creating or reshaping UI (aesthetic direction, typography, composition).
- `.claude/skills/ui-ux-pro-max/SKILL.md`: design data and UX checks (palettes, font pairings, component patterns incl. navbar, accessibility, "doesn't look professional").
- Logic, content or backend work: no design skill.

## Before presenting (non-negotiable)
Quality bar: Awwwards-level, polished, AI-futuristic, never default or templated, never the first draft.
1. `npm run build` clean (runs `tsc --noEmit` first).
2. `npm run preview` + `npm run screenshot`: review EVERY screenshot critically at 390/768/1440 (script fails on console errors).
3. Walk flows: full home scroll, service overlay open/Esc, /work → detail, /book form, request builder 3 steps, console chat, 404.
4. Animation smooth at 390px (no dropped frames, long tasks, jank).
5. Reduced-motion pass (`prefers-reduced-motion`): fully usable, poster instead of canvas.
6. Keyboard pass: skip link, focus rings, Esc closes overlays and returns focus.
7. On EVERY prompt keep `npm run dev` running (background) and give the localhost URL in the final message: the user previews every change before anything is pushed.

## Budgets (hard gates)
LCP < 2.5s mobile · CLS < 0.05 · initial JS < 180KB gz (three/gsap are separate chunks) · DPR ≤ 1.75 · adaptive particle count via `lib/caps.ts` · Lighthouse mobile ≥ 90 perf / ≥ 95 a11y.

## Content placeholders awaiting owner (`TODO(owner)` in src/content/site.ts)
WhatsApp number · hello@ mailbox · Calendly URL (`VITE_CALENDLY_URL`) · n8n webhook (`VITE_N8N_WEBHOOK_URL`) · real testimonials (swap `content/testimonials.ts`).
