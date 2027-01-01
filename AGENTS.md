# BHARGAV (JB) Portfolio & Creator Hub — Project Context

Workspace: `D:\Antigravity\portfolio`
Live URL: `https://bhargav007-wifi.github.io/`
Repository: `https://github.com/Bhargav007-wifi/Bhargav007-wifi.github.io` (`main` branch)

## Design System — Persona 5 + Cyberpunk Edgerunners Kinetic Zine (60 FPS Strict)
- **Strict Anti-AI Rules:** Zero `backdrop-blur`, zero rounded corners (`0px` everywhere), zero cyan/purple gradients, zero checkmark bullets. Pure ink-black (`#0A0A0B`), crisp off-white (`#F5F5F0`), Persona crimson (`#E60026`), and Edgerunners electric yellow (`#FFE600`) with `2px–4px` solid ink borders, hard offset shadows (`6px 6px 0 #000` / `#E60026`), diagonal `-skew-x` / `clip-path` panels, halftone dot overlays, and torn-paper SVG dividers.
- **Typography:** `Anton` (staggered cutout `BHARGAV` wordmark & mega display numbers), `Chakra Petch` (sharp uppercase UI & headlines), `JetBrains Mono` (bracketed labels `[01/ PROJECTS]`, technical specs, barcode).
- **Custom Inline SVG Art (`src/components/ZineArtwork.tsx`):** Yellow Sonix cassette tape + 60 FPS CSS equalizer waveform, manga eye + facility silhouette for THE ASHEN FACILITY, rotating tactical radar for VISION, `BHARGAV-007-WIFI` barcode stamp, and torn-paper edge dividers. Zero WebGL/canvas shaders.

## Content & Single Source of Truth
- **`src/data/profile.ts`:** Contains `PROFILE` (`BHARGAV`, `JB`, Discord `@bhxzi`, `vision` invite `https://discord.gg/9rXtJyzEyZ`, Vision Hub `https://visonhub.vercel.app/`, email `singhbhargavkrishna@gmail.com`, TikTok `https://www.tiktok.com/@perd1ta_`), `PROJECTS` (including Sonix's 4 links: iOS/Web PWA, `Sonix-Windows.exe`, `Sonix-Android.apk`, GitHub), `TECH_ARSENAL`, and `SERVICES`.
- **Interactive Features:**
  - Split diagonal Hero + Right-Column Showcase Grid (`Hero.tsx`) with scrolling yellow/black hazard ticker.
  - Persona 5 Calling Card / Dossier Modal (`ProjectModal.tsx`) with Framer Motion spring slam-in, numbered technical callouts (`01 —`), and direct download links.
  - Below-the-fold `04 / VFX & MOTION` + Arsenal (`VfxArchiveSection.tsx`), `COMMISSIONS // OPEN` (`ServicesSection.tsx`), Calling-Card Contact Footer (`ContactFooter.tsx`), and `⌘K` Rebel Terminal (`CommandPalette.tsx`).

## Automated Deployment
- Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `npm run lint`, `npm run build`, copies `dist/index.html` to `dist/404.html`, and deploys directly to GitHub Pages (`https://bhargav007-wifi.github.io/`).
- Always run `npm run lint && npm run build` locally before pushing changes.
