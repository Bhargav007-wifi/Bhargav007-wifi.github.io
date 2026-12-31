export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
  kind?: 'pwa' | 'download' | 'github' | 'discord' | 'external';
}

export interface CreatureArchetype {
  name: string;
  role: string;
  behavior: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status?: string;
  statusTone?: 'live' | 'dev' | 'community' | 'ai' | 'creative';
  summary: string;
  modalIntro: string;
  highlights: string[];
  architectureNotes?: string[];
  creatures?: CreatureArchetype[];
  tags: string[];
  links: ProjectLink[];
  accent: 'cyan' | 'rose' | 'violet' | 'blue' | 'fuchsia';
  sectionAnchor?: string;
}

export interface TechCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'violet' | 'fuchsia';
  items: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  turnaround: string;
}

/**
 * Single source of truth for personal details & social links.
 * Update discordUsername, discordInviteUrl, email, or editsUrl here anytime.
 */
export const PROFILE = {
  displayName: 'BHARGAV',
  monogram: 'JB',
  headline: 'Full-Stack Builder · Game Dev · VFX Editor · Community Founder',
  availability: 'Open for freelance web & bot projects',
  bioLine1:
    'Building high-craft cross-platform web apps, multiplayer psychological horror worlds, and AI-powered Discord ecosystems.',
  bioLine2:
    'From reactive cloud audio engines and server-authoritative Luau systems to 60 FPS motion craft.',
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
    title: 'Sonix Music Player',
    subtitle: 'Cross-Platform Cloud Audio Engine & Reactive Flux UI',
    category: 'Flagship App · Web / Android / Desktop',
    status: 'Live Across 3 Platforms',
    statusTone: 'live',
    summary:
      'Cross-platform music streaming app spanning Windows desktop, Android APK, and iOS PWA—powered by a FastAPI + Deno cloud engine with a reactive water-flux UI.',
    modalIntro:
      'Sonix delivers instant music search, gapless HTTP 206 Range audio streaming, collaborative playlists, and a sub-bass reactive water-flux canvas—engineered to stay locked at 60 FPS across desktop, Android, and iPhone.',
    highlights: [
      'Direct YouTube ytInitialData JSON search (~1s uncached) with 15-minute cache and yt-dlp fallback',
      'Serialized Deno + yt-dlp-ejs audio extraction with inflight deduplication & 206 Partial Content streaming',
      'Seamless mobile/PWA bridge (mobileApi.ts) while keeping native Windows Sonix.exe on 127.0.0.1:8765 untouched',
      'Automated CI/CD: Render Docker backend, GitHub Pages iPhone PWA, and rolling Android APK GitHub Releases',
    ],
    tags: ['React 19', 'TypeScript', 'FastAPI', 'Deno', 'Capacitor 9', 'Workbox PWA', 'Docker'],
    links: [
      {
        label: 'Launch iOS / Web PWA',
        href: 'https://bhargav007-wifi.github.io/Sonix/',
        primary: true,
        kind: 'pwa',
      },
      {
        label: 'Download Android APK',
        href: 'https://github.com/Bhargav007-wifi/Sonix/releases/download/latest/Sonix-Android.apk',
        kind: 'download',
      },
      {
        label: 'GitHub Repo',
        href: 'https://github.com/Bhargav007-wifi/Sonix',
        kind: 'github',
      },
    ],
    accent: 'cyan',
  },
  {
    id: 'ashen-facility',
    title: 'THE ASHEN FACILITY',
    subtitle: '1–4 Player Co-Op Survival & Psychological Horror',
    category: 'Flagship Game · Roblox Studio (PC / Mobile / Console)',
    status: 'In Development',
    statusTone: 'dev',
    summary:
      'After a highway road-trip crash into an ash-covered forest, players are captured and dragged into a classified government human-experimentation facility—spanning a 12-mission campaign to survive, uncover the conspiracy, and trigger the facility’s destruction.',
    modalIntro:
      'Built from the ground up in Roblox Studio with modular, server-authoritative Luau systems engineered for cross-platform atmospheric dread across PC, Mobile, and Console.',
    highlights: [
      '12-mission narrative campaign from forest capture to classified containment breaches and final self-destruct sequence',
      'Multiplayer pod lobby with reserved-server party teleportation and clean 1–4 player scaling',
      'Solo-adaptive co-op puzzles, locker/vent hiding stealth, and teammate down-and-revive tension loops',
      'Volumetric realistic lighting, dynamic fog, and 3D positional sound design tuned for spatial dread',
    ],
    architectureNotes: [
      'Modular server-authoritative Luau state machines for missions, doors, power grids, and threat pacing',
      'Zero client-trusted damage or puzzle validation; clean RemoteEvent replication layer',
    ],
    creatures: [
      {
        name: 'The Watcher',
        role: 'Reconnaissance & Line-of-Sight',
        behavior: 'Tracks movement from darkness, locks down corridors, and escalates tension when stared at.',
      },
      {
        name: 'The Stalker',
        role: 'Acoustic & Stealth Hunter',
        behavior: 'Hunts via footsteps and vocal/interaction cues, forcing careful crouching and locker timing.',
      },
      {
        name: 'The Experiment',
        role: 'Unstable Containment Subject',
        behavior: 'Erratic burst-aggression patrols through lab wings with unpredictable flank routes.',
      },
      {
        name: 'The Guardian',
        role: 'Objective Warden',
        behavior: 'Defends critical power nodes and clearance sectors, demanding coordinated team distractions.',
      },
      {
        name: 'The Main Creature',
        role: 'Apex Facility Threat',
        behavior: 'Persistent endgame antagonist whose presence warps lighting, audio, and escape sequences.',
      },
    ],
    tags: ['Roblox Studio', 'Luau', 'Server-Authoritative', 'Co-Op AI', '3D Spatial Audio'],
    links: [],
    accent: 'rose',
  },
  {
    id: 'vision-community',
    title: 'vision — Discord Community & Web Hub',
    subtitle: 'Creator Community, Staff Directory & Bio-Link Portal',
    category: 'Featured Community',
    status: 'Active Community',
    statusTone: 'community',
    summary:
      'Dedicated home for the vision Discord community paired with a custom lightweight bio-link and staff directory web hub built for speed and clean onboarding.',
    modalIntro:
      'vision brings together builders, editors, gamers, and developers under a curated Discord architecture with custom automation, structured channels, and an instant-load web portal.',
    highlights: [
      'Custom lightweight bio-link and staff directory web hub with instant mobile navigation',
      'Curated community spaces for development showcases, edits, gaming squads, and collaborations',
      'Integrated seamlessly with Vision Bot for AI utilities, moderation, and owner controls',
    ],
    tags: ['Discord Community', 'Web Portal', 'Bio-Link Hub', 'Community Design'],
    links: [
      {
        label: 'Visit Vision Hub',
        href: PROFILE.visionHubUrl,
        primary: true,
        kind: 'pwa',
      },
      {
        label: 'Join vision Discord',
        href: PROFILE.discordInviteUrl,
        kind: 'discord',
      },
    ],
    accent: 'violet',
    sectionAnchor: 'community',
  },
  {
    id: 'vision-bot',
    title: 'Vision Bot',
    subtitle: 'AI-Powered Multimodal Discord Bot',
    category: 'Automation · Python & Groq API',
    status: 'Custom Engine',
    statusTone: 'ai',
    summary:
      'Custom Python Discord bot powered by Groq API integrations, multimodal image & video analysis, strict command allowlisting, and owner-level server controls.',
    modalIntro:
      'Engineered in Python with Discord.py and ultra-low-latency Groq inference, Vision Bot brings smart media understanding and fine-grained administrative safety directly into Discord.',
    highlights: [
      'Ultra-fast Groq API LLM & vision pipeline for low-latency chat and media responses',
      'Multimodal image and video frame analysis directly inside Discord threads and channels',
      'Strict command allowlisting, permission scoping, and owner-only server governance controls',
    ],
    tags: ['Python', 'Discord.py', 'Groq API', 'Multimodal AI', 'Access Control'],
    links: [
      {
        label: 'See it in vision',
        href: PROFILE.discordInviteUrl,
        kind: 'discord',
      },
      {
        label: 'GitHub Profile',
        href: PROFILE.githubUrl,
        kind: 'github',
      },
    ],
    accent: 'blue',
  },
  {
    id: 'vfx-edits',
    title: 'VFX & Motion Edits',
    subtitle: 'Visual Effects, Color Grading & Edit Reconstructions',
    category: 'Games & VFX · Post-Production',
    status: '60 FPS Craft',
    statusTone: 'creative',
    summary:
      'High-impact visual effects, custom color correction presets, and precision edit reconstructions crafted in Adobe After Effects, Premiere Pro, and Topaz Video AI.',
    modalIntro:
      'Combining sharp rhythm-synced velocity curves, bespoke compositing, custom CC presets, and AI-upscaled 60 FPS mastering for cinematic short-form visual impact.',
    highlights: [
      'Custom After Effects compositing, motion tracking, optical glow, and seamless transitions',
      'Signature color correction presets and LUT pipelines tailored for dark, high-contrast aesthetics',
      'Frame-accurate edit reconstructions finished with Topaz Video AI upscaling and crisp temporal smoothing',
    ],
    tags: ['After Effects', 'Premiere Pro', 'Topaz Video AI', 'Color Grading', 'Motion Design'],
    links: PROFILE.editsUrl
      ? [
          {
            label: 'Watch Edits on TikTok',
            href: PROFILE.editsUrl,
            primary: true,
            kind: 'external',
          },
        ]
      : [],
    accent: 'fuchsia',
    sectionAnchor: 'games-vfx',
  },
];

export const TECH_ARSENAL: TechCategory[] = [
  {
    id: 'web-cloud',
    title: 'Web & Cloud',
    subtitle: 'Fast, responsive interfaces & resilient cloud APIs',
    accent: 'cyan',
    items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'FastAPI', 'Docker', 'Render', 'GitHub Actions'],
  },
  {
    id: 'games-bots',
    title: 'Games, Bots & Scripting',
    subtitle: 'Server-authoritative worlds & low-latency AI automation',
    accent: 'violet',
    items: ['Roblox Studio', 'Luau', 'Python', 'Groq API', 'Discord.py'],
  },
  {
    id: '3d-motion',
    title: '3D & Motion',
    subtitle: 'Atmospheric visuals, compositing & post-production',
    accent: 'fuchsia',
    items: ['Blender', 'After Effects', 'Premiere Pro', 'Topaz Video AI'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'portfolio-bio',
    title: 'Custom Portfolio & Bio-Link Hubs',
    description:
      'Bespoke creator hubs, staff directories, and glassmorphic portfolios engineered for instant mobile loads and memorable first impressions.',
    deliverables: ['Custom Responsive UI', 'Zero-Maintenance Hosting', 'SEO & OG Cards'],
    turnaround: '2–5 days',
  },
  {
    id: 'web-apps',
    title: 'Fast, Modern Landing Pages & Web Apps',
    description:
      'High-craft React + TypeScript frontends and FastAPI cloud backends built for 60 FPS motion, crisp typography, and real production traffic.',
    deliverables: ['React / Vite / Tailwind', 'API & Cloud Deployment', 'PWA Support'],
    turnaround: '4–10 days',
  },
  {
    id: 'discord-systems',
    title: 'Custom Discord Bots & Server Web Portals',
    description:
      'Tailored Python Discord bots with Groq AI, multimodal analysis, allowlisted admin tooling, and synced web portals for your community.',
    deliverables: ['Discord.py + AI', 'Role & Owner Controls', 'Server Web Portal'],
    turnaround: '3–7 days',
  },
  {
    id: 'vfx-edits',
    title: 'Short-Form VFX & Motion Edits',
    description:
      'High-impact motion edits, custom color correction looks, velocity sync, and crisp 60 FPS upscaled renders built for TikTok, Reels, and YouTube.',
    deliverables: ['After Effects VFX', 'Custom Color Grade', 'Topaz 60 FPS Master'],
    turnaround: '1–3 days',
  },
];
