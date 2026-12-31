# BHARGAV (BS) Portfolio & Creator Hub — Project Context

Workspace: `D:\Antigravity\portfolio`
Live URL: `https://bhargav007-wifi.github.io/`
Repository: `https://github.com/Bhargav007-wifi/Bhargav007-wifi.github.io` (`main` branch)

## Design System — Liquid Glass + Fluid Flux (60 FPS Strict)
- **Obsidian Base:** `#04050C`
- **Fluid Flux Orbs (`src/components/FluidBackground.tsx`, `src/index.css`):** 5 GPU-composited `mix-blend-screen` drifting radial-gradient orbs tuned to neon cyan (`#00F5FF`, `#06B6D4`) and electric neon purple (`#A855F7`, `#7C3AED`) positioned directly across the viewport behind the Navbar, Hero, and Bento cards, animated via pure CSS `transform: translate3d(...) scale(...)` + `filter: blur()`, layered with a fine-grain noise SVG overlay and a desktop-only (`pointer: fine`) RAF mouse-following neon glow. Zero WebGL/Three.js shaders.
- **Flux Intensity Toggle:** Defaults to `Vibrant` (`Calm` / `Vibrant`) persisted under `localStorage` key `bs_portfolio_flux_v2`.
- **Multi-Layer Liquid Glass (`src/components/GlassCard.tsx`, `.liquid-glass`):** Translucent dark glass fills (`rgba(255,255,255,0.04–0.07)`), `backdrop-filter: blur(20px) saturate(160%)`, crisp 1px cyan-to-purple specular gradient borders, inner top highlights, and DOM-variable (`--mx`/`--my`) refractive hover border sheen with zero React re-renders.
- **Typography:** `Plus Jakarta Sans` (display/body) + `JetBrains Mono` (tags, shortcuts, telemetry, metadata).

## Content & Single Source of Truth
- **`src/data/profile.ts`:** Contains `PROFILE` (`BHARGAV`, `BS` monogram, Discord `@bhxzi`, `vision` invite `https://discord.gg/9rXtJyzEyZ`, Vision Hub `https://visonhub.vercel.app/`, email `singhbhargavkrishna@gmail.com`, TikTok edits `https://www.tiktok.com/@perd1ta_`), `PROJECTS`, `TECH_ARSENAL`, and `SERVICES`.
- **Interactive Features:**
  - Floating Liquid-Glass Navbar with `BS` frosted monogram, smooth-scroll links, Flux toggle, and `⌘K` Command Palette (`src/components/CommandPalette.tsx`).
  - Bento-grid project cards (`src/components/ProjectsBento.tsx`) opening frosted-glass detail modals (`src/components/ProjectModal.tsx`).
  - 1-click Copy Discord / Copy Email with floating glass toast (`src/components/GlassToast.tsx`).

## Automated Deployment
- Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `npm run lint`, `npm run build`, copies `dist/index.html` to `dist/404.html`, and deploys directly to GitHub Pages (`build_type: "workflow"`).
- Always run `npm run lint && npm run build` locally before pushing changes.
