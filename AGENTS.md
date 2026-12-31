# JB Portfolio & Creator Hub — Project Context

Workspace: `D:\Antigravity\portfolio`
Live URL: `https://bhargav007-wifi.github.io/`
Repository: `https://github.com/Bhargav007-wifi/Bhargav007-wifi.github.io` (`main` branch)

## Design System — Liquid Glass + Fluid Flux (60 FPS Strict)
- **Abyssal Base:** `#05070E`
- **Fluid Flux Orbs (`src/components/FluidBackground.tsx`, `src/index.css`):** 4 GPU-composited drifting radial-gradient orbs (electric cyan `#22D3EE`, cobalt `#3B82F6`, deep violet `#7C3AED`, subtle magenta accent) animated via pure CSS `transform: translate3d(...) scale(...)` + `filter: blur()`, layered with a fine-grain noise SVG overlay and a desktop-only (`pointer: fine`) RAF mouse-following glow. Zero WebGL/Three.js shaders.
- **Flux Intensity Toggle:** `Calm` / `Vibrant` state persisted under `localStorage` key `jb_portfolio_flux_v1`.
- **Multi-Layer Liquid Glass (`src/components/GlassCard.tsx`, `.liquid-glass`):** Translucent dark glass fills (`rgba(255,255,255,0.04–0.07)`), `backdrop-filter: blur(20px) saturate(160%)`, crisp 1px top/left specular gradient borders, inner top highlights, and DOM-variable (`--mx`/`--my`) refractive hover border sheen with zero React re-renders.
- **Typography:** `Plus Jakarta Sans` (display/body) + `JetBrains Mono` (tags, shortcuts, telemetry, metadata).

## Content & Single Source of Truth
- **`src/data/profile.ts`:** Contains `PROFILE` (display name, `JB` monogram, Discord handle, `vision` server invite URL, email, optional TikTok/YouTube edits URL), `PROJECTS` (Sonix, THE ASHEN FACILITY with 5 AI creature archetypes, `vision` Discord & Web Hub, Vision Bot, VFX & Motion Edits), `TECH_ARSENAL`, and `SERVICES`.
- **Interactive Features:**
  - Floating Liquid-Glass Navbar with `JB` frosted monogram, smooth-scroll links, Flux toggle, and `⌘K` Command Palette (`src/components/CommandPalette.tsx`).
  - Bento-grid project cards (`src/components/ProjectsBento.tsx`) opening frosted-glass detail modals (`src/components/ProjectModal.tsx`).
  - 1-click Copy Discord / Copy Email with floating glass toast (`src/components/GlassToast.tsx`).

## Automated Deployment
- Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `npm run lint`, `npm run build`, copies `dist/index.html` to `dist/404.html`, and deploys directly to GitHub Pages (`build_type: "workflow"`).
- Always run `npm run lint && npm run build` locally before pushing changes.
