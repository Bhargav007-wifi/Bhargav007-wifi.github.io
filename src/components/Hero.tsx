import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Copy, MessageSquare, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GlassCard } from './GlassCard';

interface HeroProps {
  onCopyDiscord: () => void;
}

const HIGHLIGHTS = [
  { label: 'Flagship App', value: 'Sonix', meta: 'Web · Android · Win' },
  { label: 'Co-Op Horror', value: '12 Missions', meta: 'THE ASHEN FACILITY' },
  { label: 'AI & Bots', value: 'Vision Bot', meta: 'Groq Multimodal' },
  { label: 'Motion Craft', value: '60 FPS', meta: 'AE · Topaz · CC' },
];

export const Hero: React.FC<HeroProps> = ({ onCopyDiscord }) => {
  return (
    <section id="top" className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-6xl relative">
        {/* Glowing cyan-to-purple radial spotlight directly behind the Hero headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-12 sm:left-6 w-[92vw] max-w-[780px] h-[340px] sm:h-[400px] rounded-full blur-[88px] mix-blend-screen opacity-80"
          style={{
            background:
              'radial-gradient(ellipse 65% 58% at 32% 45%, rgba(0, 245, 255, 0.34), rgba(6, 182, 212, 0.18) 38%, transparent 72%), radial-gradient(ellipse 62% 56% at 68% 52%, rgba(168, 85, 247, 0.36), rgba(124, 58, 237, 0.18) 42%, transparent 74%)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-4xl"
        >
          {/* Glowing Glass Availability Badge */}
          <div className="inline-flex items-center gap-2.5 liquid-pill rounded-full px-3.5 py-1.5 mb-7">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-tr from-emerald-400 to-cyan-300 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
            </span>
            <span className="text-xs font-mono tracking-tight text-cyan-100/95">
              {PROFILE.availability}
            </span>
          </div>

          {/* Bold Gradient-Lit Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-white">
            Crafting{' '}
            <span className="bg-gradient-to-r from-[#00F5FF] via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              liquid-fast software
            </span>
            , horror worlds &amp; motion systems.
          </h1>

          {/* Role Sub-headline */}
          <p className="mt-5 text-xs sm:text-sm font-mono uppercase tracking-[0.16em] text-cyan-200/80 flex flex-wrap items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300 shrink-0" />
            <span>{PROFILE.headline}</span>
          </p>

          {/* Sharp 2-Line Bio */}
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300/90">
            {PROFILE.bioLine1} {PROFILE.bioLine2}
          </p>

          {/* Hero CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="liquid-btn-primary rounded-full px-6 py-3 text-sm font-semibold text-white inline-flex items-center gap-2 active:scale-[0.98]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 text-cyan-200" />
            </a>

            <a
              href={PROFILE.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-pill rounded-full px-5 py-3 text-sm font-semibold text-slate-100 hover:text-white hover:bg-white/[0.1] inline-flex items-center gap-2 transition-colors active:scale-[0.98]"
            >
              <MessageSquare className="h-4 w-4 text-violet-300" />
              <span>Join {PROFILE.discordServerName} Discord</span>
            </a>

            <button
              type="button"
              onClick={onCopyDiscord}
              className="liquid-pill rounded-full px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.1] inline-flex items-center gap-2 transition-colors cursor-pointer active:scale-[0.98]"
            >
              <Copy className="h-3.5 w-3.5 text-cyan-300" />
              <span>Copy Discord</span>
            </button>
          </div>
        </motion.div>

        {/* Glass Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {HIGHLIGHTS.map((item) => (
            <GlassCard key={item.label} className="rounded-2xl p-4 sm:p-5">
              <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-400">
                {item.label}
              </div>
              <div className="mt-1.5 text-lg sm:text-xl font-bold tracking-tight text-white">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-mono text-cyan-200/75 truncate">{item.meta}</div>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
