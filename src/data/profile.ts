export interface ProjectLink {
  label: string;
  href: string;
  tone?: 'crimson' | 'yellow' | 'paper' | 'ink';
  kind?: 'pwa' | 'download' | 'github' | 'discord' | 'external';
}

export interface CreatureArchetype {
  name: string;
  role: string;
  behavior: string;
}

export interface ProjectItem {
  id: string;
  fileNo: string;
  kanji: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  status: string;
  summary: string;
  modalIntro: string;
  highlights: string[];
  architectureNotes?: string[];
  creatures?: CreatureArchetype[];
  tags: string[];
  links: ProjectLink[];
  palette: 'yellow' | 'crimson' | 'paper';
}

export interface TechCategory {
  id: string;
  code: string;
  title: string;
  items: string[];
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  turnaround: string;
  accent: 'crimson' | 'yellow' | 'paper';
}

/**
 * Single source of truth for personal details & social links.
 */
export const PROFILE = {
  displayName: 'BHARGAV',
  jpTag: 'バーガヴ // 開発者 // REBEL DEV',
  monogram: 'JB',
  roleBar: 'FULL-STACK BUILDER • GAME DEV • VFX EDITOR',
  headline: 'CRAFTING LIQUID-FAST SOFTWARE, HORROR WORLDS & MOTION SYSTEMS.',
  availability: 'OPEN FOR FREELANCE // 2027',
  barcodeId: 'BHARGAV-007-WIFI',
  bio:
    'Building cross-platform music engines, 1–4 player psychological horror games in Luau, AI-powered Discord ecosystems, and razor-sharp 60 FPS motion edits.',
  githubUrl: 'https://github.com/Bhargav007-wifi',
  githubHandle: 'Bhargav007-wifi',
  discordUsername: '@bhxzi',
  discordServerName: 'vision',
  discordInviteUrl: 'https://discord.gg/9rXtJyzEyZ',
  visionHubUrl: 'https://visonhub.vercel.app/',
  email: 'singhbhargavkrishna@gmail.com',
  editsUrl: 'https://www.tiktok.com/@perd1ta_',
  tiktokHandle: '@perd1ta_',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sonix',
    fileNo: '01',
    kanji: '音響',
    title: 'SONIX MUSIC PLAYER',
    shortTitle: 'SONIX MUSIC PLAYER',
    subtitle: 'CROSS-PLATFORM CLOUD AUDIO ENGINE & 60 FPS PWA',
    category: 'WEB PWA // WINDOWS .EXE // ANDROID APK',
    status: 'LIVE // 3 PLATFORMS',
    summary:
      'Cookie-free 320kbps music streaming engine across Windows .exe, Android APK, and iOS/Desktop PWA—backed by FastAPI, Deno, HTTP 206 Range proxying, and offline IndexedDB uploads.',
    modalIntro:
      'Sonix is an end-to-end streaming architecture engineered for zero-cookie reliability and locked 60 FPS playback across native Windows desktop, Android APK, and installable iOS/Windows PWAs.',
    highlights: [
      'Cookie-free 320kbps multi-tier audio resolver: strict JioSaavn M4A → SoundCloud scsearch8/HLS → Audius → Deno bgutil PO-token YouTube & Deezer US fallback',
      'True HTTP 206 Partial Content Range proxying with instant seeking, CORS *, and zero-stall 16KB async chunk streaming on Render',
      '"+ Add Song" native modal supporting offline local audio uploads stored in IndexedDB (ID3v2/filename parsing) plus YouTube/SoundCloud/direct audio URL resolution',
      'Fully automated CI/CD pipeline: Render Docker backend, GitHub Pages installable PWA, and atomic rolling GitHub Releases for Sonix-Windows.exe + Sonix-Android.apk',
    ],
    architectureNotes: [
      'Desktop Sonix.exe runs natively on 127.0.0.1:8765 via PyWebView + FastAPI while mobile/PWA seamlessly bridges to Render via mobileApi.ts',
      'Direct YouTube ytInitialData JSON search with 450ms debounce, AbortController cancellation, and 15-minute server search cache',
    ],
    tags: ['REACT 19', 'TYPESCRIPT', 'FASTAPI', 'DENO', 'CAPACITOR', 'DOCKER'],
    links: [
      {
        label: 'LAUNCH iOS/WEB PWA ⚡',
        href: 'https://bhargav007-wifi.github.io/Sonix/',
        tone: 'crimson',
        kind: 'pwa',
      },
      {
        label: 'DOWNLOAD WINDOWS (.EXE) ↓',
        href: 'https://github.com/Bhargav007-wifi/Sonix/releases/download/latest/Sonix-Windows.exe',
        tone: 'yellow',
        kind: 'download',
      },
      {
        label: 'DOWNLOAD ANDROID APK ↓',
        href: 'https://github.com/Bhargav007-wifi/Sonix/releases/download/latest/Sonix-Android.apk',
        tone: 'paper',
        kind: 'download',
      },
      {
        label: 'GITHUB REPO ↗',
        href: 'https://github.com/Bhargav007-wifi/Sonix',
        tone: 'ink',
        kind: 'github',
      },
    ],
    palette: 'yellow',
  },
  {
    id: 'ashen-facility',
    fileNo: '02',
    kanji: '恐怖',
    title: 'THE ASHEN FACILITY',
    shortTitle: 'THE ASHEN FACILITY',
    subtitle: '1–4 PLAYER CO-OP SURVIVAL & PSYCHOLOGICAL HORROR',
    category: 'ROBLOX STUDIO // LUAU // PC • MOBILE • CONSOLE',
    status: 'IN DEVELOPMENT',
    summary:
      'After a highway road-trip crash into an ash-covered forest, players are captured and dragged into a classified government experimentation facility—spanning a 12-mission campaign to survive and trigger its destruction.',
    modalIntro:
      'Built from scratch in Roblox Studio with modular, server-authoritative Luau systems engineered for atmospheric dread across PC, Mobile, and Console.',
    highlights: [
      '12-mission narrative campaign from highway forest capture through containment breaches to the final facility self-destruct sequence',
      'Multiplayer pod lobby with reserved-server party teleportation and clean 1–4 player difficulty scaling',
      'Solo-adaptive co-op puzzles, locker/vent stealth hiding, and high-tension teammate down-and-revive mechanics',
      'Volumetric lighting, dense ash fog, and 3D positional spatial audio tuned for acoustic horror cues',
    ],
    architectureNotes: [
      'Modular server-authoritative Luau state machines governing missions, clearance doors, power grids, and threat director pacing',
      'Zero client-trusted damage or puzzle resolution; strict RemoteEvent replication boundaries',
    ],
    creatures: [
      {
        name: 'THE WATCHER',
        role: 'LINE-OF-SIGHT RECON',
        behavior: 'Tracks movement from shadow corridors and escalates dread when stared at.',
      },
      {
        name: 'THE STALKER',
        role: 'ACOUSTIC HUNTER',
        behavior: 'Hunts footsteps and interaction noise, demanding timed crouches and locker stealth.',
      },
      {
        name: 'THE EXPERIMENT',
        role: 'CONTAINMENT SUBJECT',
        behavior: 'Erratic burst-aggression patrols through lab wings with unpredictable flank routes.',
      },
      {
        name: 'THE GUARDIAN',
        role: 'SECTOR WARDEN',
        behavior: 'Defends critical power nodes and clearance sectors, requiring coordinated distractions.',
      },
      {
        name: 'THE MAIN CREATURE',
        role: 'APEX ANTAGONIST',
        behavior: 'Persistent endgame threat warping lighting, spatial audio, and escape sequences.',
      },
    ],
    tags: ['ROBLOX STUDIO', 'LUAU', 'CO-OP HORROR', 'SERVER-AUTHORITATIVE', '3D AUDIO'],
    links: [],
    palette: 'crimson',
  },
  {
    id: 'vision',
    fileNo: '03',
    kanji: '視覚',
    title: 'VISION // COMMUNITY & AI BOT',
    shortTitle: 'VISION',
    subtitle: 'DISCORD COMMUNITY, VISION HUB & MULTIMODAL PYTHON AI BOT',
    category: 'DISCORD ECOSYSTEM // PYTHON // GROQ AI // WEB HUB',
    status: 'ACTIVE // ONLINE',
    summary:
      'The vision Discord community paired with its custom fast-load Vision Hub bio-link & staff directory plus Vision Bot—an AI Python bot with Groq inference and multimodal image/video analysis.',
    modalIntro:
      'A unified creator ecosystem: the vision Discord server, the custom Vision Hub web portal (visonhub.vercel.app), and Vision Bot—engineered in Python with Groq API multimodal analysis and owner-level server controls.',
    highlights: [
      'Vision Hub (visonhub.vercel.app): custom lightweight bio-link & staff directory web portal built for instant mobile onboarding',
      'Vision Bot (Python + Discord.py + Groq API): low-latency AI chat plus multimodal image and video frame analysis inside Discord',
      'Strict command allowlisting, permission scoping, and owner-only governance tooling for safe server operations',
      'Active Discord community built for builders, VFX editors, gamers, and full-stack collaborators',
    ],
    tags: ['DISCORD.PY', 'PYTHON', 'GROQ API', 'MULTIMODAL AI', 'VISION HUB'],
    links: [
      {
        label: 'VISIT VISION HUB ↗',
        href: PROFILE.visionHubUrl,
        tone: 'yellow',
        kind: 'pwa',
      },
      {
        label: 'JOIN VISION DISCORD ⚡',
        href: PROFILE.discordInviteUrl,
        tone: 'crimson',
        kind: 'discord',
      },
      {
        label: 'GITHUB PROFILE ↗',
        href: PROFILE.githubUrl,
        tone: 'paper',
        kind: 'github',
      },
    ],
    palette: 'yellow',
  },
  {
    id: 'vfx-edits',
    fileNo: '04',
    kanji: '映像',
    title: 'VFX & MOTION ARCHIVE',
    shortTitle: 'VFX & MOTION',
    subtitle: 'AFTER EFFECTS COMPOSITING, COLOR GRADING & 60 FPS MASTERS',
    category: 'POST-PRODUCTION // 60 FPS // SHORT-FORM',
    status: '60 FPS CRAFT',
    summary:
      'High-impact visual effects, custom color correction presets, velocity sync, and precision edit reconstructions crafted in Adobe After Effects, Premiere Pro, and Topaz Video AI.',
    modalIntro:
      'Precision rhythm-synced velocity curves, bespoke After Effects compositing, custom high-contrast CC presets, and Topaz Video AI 60 FPS mastering built for maximum visual punch.',
    highlights: [
      'Custom After Effects compositing, optical glow, 3D camera tracking, and frame-exact transitions',
      'Signature color correction presets and dark high-contrast LUT pipelines',
      'Precision edit reconstructions finished with Topaz Video AI upscaling and temporal smoothing',
    ],
    tags: ['AFTER EFFECTS', 'PREMIERE PRO', 'TOPAZ VIDEO AI', 'BLENDER', '60 FPS'],
    links: [
      {
        label: 'WATCH EDITS ON TIKTOK ↗',
        href: PROFILE.editsUrl,
        tone: 'crimson',
        kind: 'external',
      },
    ],
    palette: 'paper',
  },
];

export const TECH_ARSENAL: TechCategory[] = [
  {
    id: 'web-cloud',
    code: 'SYS // 01',
    title: 'WEB & CLOUD',
    items: ['REACT 19', 'TYPESCRIPT', 'VITE', 'TAILWIND CSS', 'FASTAPI', 'DENO', 'DOCKER', 'RENDER', 'GITHUB ACTIONS'],
  },
  {
    id: 'games-bots',
    code: 'SYS // 02',
    title: 'GAMES, BOTS & SCRIPTING',
    items: ['ROBLOX STUDIO', 'LUAU', 'PYTHON', 'DISCORD.PY', 'GROQ API', 'CAPACITOR'],
  },
  {
    id: '3d-motion',
    code: 'SYS // 03',
    title: '3D & MOTION',
    items: ['AFTER EFFECTS', 'PREMIERE PRO', 'TOPAZ VIDEO AI', 'BLENDER'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-portfolios',
    code: 'SRV // 01',
    title: 'WEB APPS & PORTFOLIOS',
    description:
      'High-impact custom portfolios, creator bio-link hubs, landing pages, and full-stack React + FastAPI apps engineered for instant mobile speed and zero template look.',
    deliverables: ['CUSTOM REACT + TS UI', 'CLOUD API & DEPLOYMENT', 'INSTALLABLE PWA'],
    turnaround: '2–10 DAYS',
    accent: 'crimson',
  },
  {
    id: 'discord-bots',
    code: 'SRV // 02',
    title: 'CUSTOM AI DISCORD BOTS',
    description:
      'Tailored Python Discord bots powered by Groq AI, multimodal image/video analysis, allowlisted admin governance, and synced server web portals.',
    deliverables: ['PYTHON + DISCORD.PY', 'GROQ MULTIMODAL AI', 'SERVER WEB PORTAL'],
    turnaround: '3–7 DAYS',
    accent: 'yellow',
  },
  {
    id: 'vfx-motion',
    code: 'SRV // 03',
    title: 'VFX / MOTION EDITS',
    description:
      'Kinetic short-form visual effects, velocity sync, custom color grading presets, and crisp 60 FPS Topaz-upscaled renders built for TikTok, Reels, and YouTube.',
    deliverables: ['AFTER EFFECTS VFX', 'CUSTOM COLOR GRADE', '60 FPS TOPAZ MASTER'],
    turnaround: '1–3 DAYS',
    accent: 'paper',
  },
];
