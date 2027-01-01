import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/profile';
import {
  AshenFacilityArt,
  BarcodeStamp,
  SonixCassetteArt,
  VisionRadarArt,
} from './ZineArtwork';

interface HeroProps {
  onCopyDiscord: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const WORDMARK_LETTERS: {
  char: string;
  bg: string;
  text: string;
  rotate: string;
  shadow: string;
}[] = [
  { char: 'B', bg: 'bg-[#E60026]', text: 'text-[#F5F5F0]', rotate: '-rotate-3', shadow: 'shadow-[5px_5px_0_#000000]' },
  { char: 'H', bg: 'bg-[#F5F5F0]', text: 'text-[#0A0A0B]', rotate: 'rotate-2', shadow: 'shadow-[5px_5px_0_#E60026]' },
  { char: 'A', bg: 'bg-[#FFE600]', text: 'text-[#0A0A0B]', rotate: '-rotate-2', shadow: 'shadow-[5px_5px_0_#000000]' },
  { char: 'R', bg: 'bg-[#E60026]', text: 'text-[#F5F5F0]', rotate: 'rotate-3', shadow: 'shadow-[5px_5px_0_#FFE600]' },
  { char: 'G', bg: 'bg-[#F5F5F0]', text: 'text-[#0A0A0B]', rotate: '-rotate-3', shadow: 'shadow-[5px_5px_0_#E60026]' },
  { char: 'A', bg: 'bg-[#FFE600]', text: 'text-[#0A0A0B]', rotate: 'rotate-2', shadow: 'shadow-[5px_5px_0_#000000]' },
  { char: 'V', bg: 'bg-[#E60026]', text: 'text-[#F5F5F0]', rotate: '-rotate-2', shadow: 'shadow-[5px_5px_0_#F5F5F0]' },
];

export const Hero: React.FC<HeroProps> = ({ onCopyDiscord, onSelectProject }) => {
  const sonix = PROJECTS.find((p) => p.id === 'sonix')!;
  const ashen = PROJECTS.find((p) => p.id === 'ashen-facility')!;
  const vision = PROJECTS.find((p) => p.id === 'vision')!;

  const tickerText =
    'REBEL SYSTEM // 60 FPS // OPEN FOR FREELANCE // SONIX LIVE ON WINDOWS + iOS + ANDROID // THE ASHEN FACILITY // VISION HUB // ';

  return (
    <section
      id="top"
      className="relative w-full bg-[#0A0A0B] zine-grid border-b-[3px] border-[#F5F5F0] overflow-x-hidden"
    >
      {/* Subtle Crimson Diagonal Background Slash on Desktop */}
      <div
        className="hidden lg:block pointer-events-none absolute inset-y-0 left-[44%] w-[160px] bg-[#E60026]/12 -skew-x-12 border-x-[2px] border-[#E60026]/40"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* ============================================================
            LEFT COLUMN: CUTOUT HERO + CTAS + BARCODE STAMP
            ============================================================ */}
        <div className="lg:col-span-5 relative px-4 sm:px-7 lg:px-8 pt-8 sm:pt-10 pb-10 flex flex-col justify-between halftone-dark border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-[#F5F5F0]">
          {/* Diagonal Torn-Paper Vertical Edge Overlay on Desktop */}
          <svg
            viewBox="0 0 24 800"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute top-0 -right-[13px] w-[24px] h-full z-20"
            aria-hidden="true"
          >
            <polygon
              fill="#E60026"
              points="12,0 24,52 6,110 22,175 4,240 24,310 8,380 22,455 5,525 24,600 7,675 22,740 12,800 0,800 0,0"
            />
            <polygon
              fill="#F5F5F0"
              points="9,0 20,52 3,110 18,175 2,240 20,310 5,380 18,455 2,525 20,600 4,675 18,740 9,800 6,800 15,740 1,675 17,600 0,525 15,455 2,380 17,310 0,240 15,175 0,110 17,52 6,0"
            />
          </svg>

          <div>
            {/* Japanese / Rebel Dev Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="inline-flex items-center gap-2 bg-[#0A0A0B] border-[2px] border-[#FFE600] px-3 py-1 mb-5 shadow-[4px_4px_0_#E60026]"
            >
              <span className="w-2.5 h-2.5 bg-[#E60026] inline-block" />
              <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#FFE600]">
                {PROFILE.jpTag}
              </span>
            </motion.div>

            {/* Staggered Persona 5 Cutout BHARGAV Wordmark */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              aria-label={PROFILE.displayName}
              className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-6 select-none"
            >
              {WORDMARK_LETTERS.map((tile, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center justify-center w-11 h-14 sm:w-14 sm:h-[72px] xl:w-[60px] xl:h-[78px] ${tile.bg} ${tile.text} ${tile.rotate} ${tile.shadow} border-[3px] border-[#0A0A0B] font-display text-5xl sm:text-6xl xl:text-[68px] leading-none`}
                >
                  {tile.char}
                </span>
              ))}
            </motion.h1>

            {/* Yellow Slanted Role Bar */}
            <div className="mb-6 inline-block max-w-full">
              <div className="-skew-x-12 bg-[#FFE600] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-4 py-2 shadow-[6px_6px_0_#E60026]">
                <p className="skew-x-12 font-ui text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
                  {PROFILE.roleBar}
                </p>
              </div>
            </div>

            {/* Punchy Uppercase Headline */}
            <h2 className="font-ui text-2xl sm:text-3xl xl:text-[34px] font-bold uppercase leading-[1.08] tracking-tight text-[#F5F5F0] mb-4">
              {PROFILE.headline}
            </h2>

            {/* Tight Bio */}
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#F5F5F0]/80 max-w-xl mb-7 font-medium border-l-[4px] border-[#E60026] pl-4">
              {PROFILE.bio}
            </p>

            {/* Sharp Angled CTA Buttons (Snappy P5 Hover Invert) */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <a
                href="#projects"
                className="zine-snap -skew-x-12 bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#F5F5F0] px-5 py-3 shadow-[5px_5px_0_#000000] hover:bg-[#F5F5F0] hover:text-[#0A0A0B] hover:border-[#0A0A0B] hover:shadow-[6px_6px_0_#FFE600]"
              >
                <span className="inline-block skew-x-12 font-mono text-xs sm:text-sm font-bold tracking-wider">
                  [ EXPLORE WORK ↘ ]
                </span>
              </a>

              <a
                href={PROFILE.discordInviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="zine-snap -skew-x-12 bg-[#FFE600] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-5 py-3 shadow-[5px_5px_0_#E60026] hover:bg-[#0A0A0B] hover:text-[#FFE600] hover:border-[#FFE600]"
              >
                <span className="inline-block skew-x-12 font-mono text-xs sm:text-sm font-bold tracking-wider">
                  [ JOIN VISION DISCORD ⚡ ]
                </span>
              </a>

              <button
                type="button"
                onClick={onCopyDiscord}
                className="zine-snap -skew-x-12 bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-5 py-3 shadow-[5px_5px_0_#000000] hover:bg-[#E60026] hover:text-[#F5F5F0] hover:border-[#F5F5F0] cursor-pointer"
              >
                <span className="inline-block skew-x-12 font-mono text-xs sm:text-sm font-bold tracking-wider">
                  [ COPY DISCORD ]
                </span>
              </button>
            </div>
          </div>

          {/* Bottom-Left Barcode Stamp + Quick Telemetry */}
          <div className="pt-4 border-t-[2px] border-[#F5F5F0]/20 flex flex-wrap items-end justify-between gap-4">
            <BarcodeStamp code={PROFILE.barcodeId} />

            <div className="text-right font-mono text-[11px] leading-snug">
              <div className="text-[#FFE600] font-bold">HANDLE // {PROFILE.discordUsername}</div>
              <div className="text-[#F5F5F0]/75">GITHUB // {PROFILE.githubHandle}</div>
              <div className="text-[#E60026] font-bold">STATUS // ONLINE</div>
            </div>
          </div>
        </div>

        {/* ============================================================
            RIGHT COLUMN: DYNAMIC SLANTED SHOWCASE GRID (01 / 02 / 03)
            ============================================================ */}
        <div
          id="projects"
          className="lg:col-span-7 relative px-4 sm:px-6 lg:px-8 py-8 sm:py-10 bg-[#0A0A0B] scanlines-subtle space-y-6"
        >
          {/* Section Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5">
              <span className="bg-[#FFE600] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-2.5 py-1 font-mono text-xs font-bold shadow-[3px_3px_0_#E60026]">
                [01/ PROJECTS]
              </span>
              <span className="font-ui text-sm font-bold uppercase tracking-[0.16em] text-[#F5F5F0]/80">
                FEATURED SYSTEMS // CLICK ANY FILE FOR DOSSIER
              </span>
            </div>
          </div>

          {/* ----------------------------------------------------------
              CARD 01: SONIX MUSIC PLAYER (FLAGSHIP YELLOW + BLACK)
              ---------------------------------------------------------- */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28, delay: 0.05 }}
            className="relative bg-[#111114] border-[3px] border-[#FFE600] shadow-[7px_7px_0_#E60026] p-4 sm:p-5"
          >
            {/* Header Strip */}
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4 pb-3 border-b-[2px] border-[#FFE600]/40">
              <div className="flex items-center gap-3">
                <span className="bg-[#FFE600] text-[#0A0A0B] font-display text-3xl px-2.5 py-0.5 leading-none border-[2px] border-[#0A0A0B] shadow-[3px_3px_0_#E60026]">
                  {sonix.fileNo}
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-[#F5F5F0] leading-none">
                      {sonix.title}
                    </h3>
                    <span className="bg-[#E60026] text-[#F5F5F0] px-2 py-0.5 font-mono text-xs font-bold">
                      {sonix.kanji}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] font-bold text-[#FFE600] tracking-wider mt-1">
                    {sonix.category}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(sonix)}
                className="zine-snap bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-3 py-1.5 font-mono text-[11px] font-bold shadow-[3px_3px_0_#E60026] hover:bg-[#FFE600] cursor-pointer"
              >
                [ FILE // 01 DOSSIER ↗ ]
              </button>
            </div>

            {/* Yellow Cassette + Animated Yellow Waveform */}
            <div className="mb-4">
              <SonixCassetteArt />
            </div>

            {/* Black Angled Info Block */}
            <div className="bg-[#0A0A0B] border-[2px] border-[#F5F5F0]/80 p-3.5 mb-4 clip-slash-tr">
              <p className="text-xs sm:text-sm text-[#F5F5F0]/90 leading-relaxed font-medium">
                {sonix.summary}
              </p>
              {/* Sharp Rectangular Tech Tags */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {sonix.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#FFE600] text-[#0A0A0B] border-[1.5px] border-[#0A0A0B] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* ALL 4 Direct Action Links (PWA + Windows EXE + Android APK + GitHub) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {sonix.links.map((link) => {
                const styleMap: Record<NonNullable<typeof link.tone>, string> = {
                  crimson:
                    'bg-[#E60026] text-[#F5F5F0] border-[#F5F5F0] shadow-[4px_4px_0_#000000] hover:bg-[#F5F5F0] hover:text-[#0A0A0B] hover:border-[#0A0A0B]',
                  yellow:
                    'bg-[#FFE600] text-[#0A0A0B] border-[#0A0A0B] shadow-[4px_4px_0_#E60026] hover:bg-[#F5F5F0] hover:text-[#0A0A0B]',
                  paper:
                    'bg-[#F5F5F0] text-[#0A0A0B] border-[#0A0A0B] shadow-[4px_4px_0_#000000] hover:bg-[#FFE600] hover:text-[#0A0A0B]',
                  ink:
                    'bg-[#0A0A0B] text-[#F5F5F0] border-[#F5F5F0] shadow-[4px_4px_0_#FFE600] hover:bg-[#E60026] hover:border-[#0A0A0B]',
                };
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`zine-snap inline-flex items-center justify-center border-[2px] px-3 py-2.5 font-mono text-[11px] font-bold tracking-wider text-center ${
                      styleMap[link.tone ?? 'paper']
                    }`}
                  >
                    [ {link.label} ]
                  </a>
                );
              })}
            </div>
          </motion.article>

          {/* ----------------------------------------------------------
              BOTTOM SPLIT: CARD 02 (THE ASHEN FACILITY) & CARD 03 (VISION)
              ---------------------------------------------------------- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* CARD 02: THE ASHEN FACILITY (CRIMSON & BLACK) */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28, delay: 0.12 }}
              className="relative bg-[#E60026] text-[#F5F5F0] border-[3px] border-[#0A0A0B] shadow-[7px_7px_0_#F5F5F0] p-4 flex flex-col justify-between halftone-ink"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#0A0A0B] text-[#FFE600] font-display text-2xl px-2 py-0.5 leading-none border-[2px] border-[#F5F5F0]">
                      {ashen.fileNo}
                    </span>
                    <span className="bg-[#F5F5F0] text-[#0A0A0B] px-1.5 py-0.5 font-mono text-xs font-bold border-[2px] border-[#0A0A0B]">
                      {ashen.kanji}
                    </span>
                  </div>
                  <span className="bg-[#0A0A0B] text-[#F5F5F0] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider border-[1.5px] border-[#FFE600]">
                    {ashen.status}
                  </span>
                </div>

                <AshenFacilityArt />

                <h3 className="mt-3 font-display text-2xl sm:text-[26px] tracking-wide text-[#F5F5F0] leading-none drop-shadow-[2px_2px_0_#0A0A0B]">
                  {ashen.title}
                </h3>
                <p className="mt-1.5 font-mono text-[10px] font-bold text-[#FFE600] bg-[#0A0A0B] inline-block px-2 py-0.5 tracking-wider">
                  1–4 PLAYER CO-OP HORROR • ROBLOX STUDIO • LUAU
                </p>
                <p className="mt-2.5 text-xs text-[#F5F5F0] bg-[#0A0A0B]/90 p-2.5 border-[2px] border-[#0A0A0B] leading-relaxed font-medium">
                  Highway crash into an ash-covered forest. 12-mission survival campaign against 5 distinct AI threats inside a classified government facility.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(ashen)}
                className="zine-snap mt-4 w-full bg-[#0A0A0B] text-[#FFE600] border-[2px] border-[#F5F5F0] py-2.5 px-3 font-mono text-xs font-bold tracking-wider shadow-[4px_4px_0_#FFE600] hover:bg-[#FFE600] hover:text-[#0A0A0B] hover:border-[#0A0A0B] cursor-pointer"
              >
                [ ENTER FACILITY ↗ ]
              </button>
            </motion.article>

            {/* CARD 03: VISION (ELECTRIC YELLOW & BLACK) */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28, delay: 0.18 }}
              className="relative bg-[#FFE600] text-[#0A0A0B] border-[3px] border-[#0A0A0B] shadow-[7px_7px_0_#E60026] p-4 flex flex-col justify-between halftone-ink"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#0A0A0B] text-[#F5F5F0] font-display text-2xl px-2 py-0.5 leading-none border-[2px] border-[#0A0A0B]">
                      {vision.fileNo}
                    </span>
                    <span className="bg-[#E60026] text-[#F5F5F0] px-1.5 py-0.5 font-mono text-xs font-bold border-[2px] border-[#0A0A0B]">
                      {vision.kanji}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(vision)}
                    className="bg-[#0A0A0B] text-[#FFE600] px-2 py-0.5 font-mono text-[10px] font-bold border-[1.5px] border-[#0A0A0B] hover:bg-[#E60026] hover:text-[#F5F5F0] cursor-pointer"
                  >
                    [ DOSSIER ↗ ]
                  </button>
                </div>

                <VisionRadarArt />

                <h3 className="mt-3 font-display text-2xl sm:text-[26px] tracking-wide text-[#0A0A0B] leading-none">
                  {vision.title}
                </h3>
                <p className="mt-1.5 font-mono text-[10px] font-bold text-[#F5F5F0] bg-[#0A0A0B] inline-block px-2 py-0.5 tracking-wider">
                  DISCORD SERVER • VISION BOT (PYTHON/GROQ) • WEB HUB
                </p>
                <p className="mt-2.5 text-xs text-[#0A0A0B] bg-[#F5F5F0] p-2.5 border-[2px] border-[#0A0A0B] leading-relaxed font-semibold">
                  Creator Discord community, custom Vision Hub staff/bio portal, and multimodal AI Python bot with image/video analysis & owner controls.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={PROFILE.visionHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zine-snap inline-flex items-center justify-center bg-[#0A0A0B] text-[#FFE600] border-[2px] border-[#0A0A0B] py-2.5 px-2 font-mono text-[11px] font-bold shadow-[3px_3px_0_#E60026] hover:bg-[#E60026] hover:text-[#F5F5F0] text-center"
                >
                  [ VISION HUB ↗ ]
                </a>
                <a
                  href={PROFILE.discordInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zine-snap inline-flex items-center justify-center bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#0A0A0B] py-2.5 px-2 font-mono text-[11px] font-bold shadow-[3px_3px_0_#0A0A0B] hover:bg-[#F5F5F0] hover:text-[#0A0A0B] text-center"
                >
                  [ JOIN VISION ⚡ ]
                </a>
              </div>
            </motion.article>
          </div>
        </div>
      </div>

      {/* ============================================================
          DIAGONAL HAZARD TAPE TICKER STRIP (LOCKED 60 FPS)
          ============================================================ */}
      <div className="relative w-full border-t-[3px] border-[#0A0A0B] bg-[#FFE600] text-[#0A0A0B] overflow-hidden py-2">
        <div className="h-2 w-full hazard-stripes absolute top-0 left-0" aria-hidden="true" />
        <div className="flex w-max animate-hazard-ticker pt-1.5">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center whitespace-nowrap font-mono text-xs sm:text-sm font-bold tracking-[0.18em] uppercase"
            >
              <span className="px-4">{tickerText}</span>
              <span className="px-4 text-[#E60026]">{tickerText}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
