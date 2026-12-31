import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Download,
  Film,
  Gamepad2,
  Github,
  Globe,
  MessageSquare,
  Music2,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import { GlassCard } from './GlassCard';

interface ProjectsBentoProps {
  onSelectProject: (project: ProjectItem) => void;
}

const EQ_BARS = [
  { h: '48%', dur: '0.95s', delay: '0s' },
  { h: '84%', dur: '1.15s', delay: '0.12s' },
  { h: '64%', dur: '0.88s', delay: '0.24s' },
  { h: '96%', dur: '1.22s', delay: '0.06s' },
  { h: '58%', dur: '0.92s', delay: '0.18s' },
  { h: '88%', dur: '1.08s', delay: '0.3s' },
  { h: '44%', dur: '0.85s', delay: '0.15s' },
  { h: '76%', dur: '1.18s', delay: '0.22s' },
  { h: '62%', dur: '1.02s', delay: '0.08s' },
];

const statusBadgeStyle = (tone?: ProjectItem['statusTone']) => {
  switch (tone) {
    case 'live':
      return 'bg-emerald-400/12 border-emerald-300/30 text-emerald-200';
    case 'dev':
      return 'bg-rose-500/15 border-rose-400/35 text-rose-200';
    case 'community':
      return 'bg-violet-500/15 border-violet-400/35 text-violet-200';
    case 'ai':
      return 'bg-blue-500/15 border-blue-400/35 text-blue-200';
    default:
      return 'bg-fuchsia-500/15 border-fuchsia-400/35 text-fuchsia-200';
  }
};

export const ProjectsBento: React.FC<ProjectsBentoProps> = ({ onSelectProject }) => {
  const sonix = PROJECTS[0];
  const ashen = PROJECTS[1];
  const visionCommunity = PROJECTS[2];
  const visionBot = PROJECTS[3];
  const vfxEdits = PROJECTS[4];

  return (
    <section id="projects" className="relative py-16 sm:py-24 px-4 sm:px-6 scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-cyan-300/90">
              Featured Work &amp; Ecosystems
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Selected Builds
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Click any card to inspect full architecture breakdowns, system highlights, and direct links.
          </p>
        </motion.div>

        {/* 12-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* CARD 1: LARGE FLAGSHIP — SONIX MUSIC PLAYER (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.48 }}
            className="lg:col-span-7"
          >
            <GlassCard
              role="button"
              tabIndex={0}
              onClick={() => onSelectProject(sonix)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(sonix);
                }
              }}
              className="rounded-3xl p-6 sm:p-7 h-full cursor-pointer group"
            >
              <div className="flex flex-col h-full justify-between gap-6">
                <div>
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-400/25 via-blue-500/25 to-violet-500/30 border border-cyan-300/30 flex items-center justify-center shadow-[0_0_24px_-6px_rgba(34,211,238,0.6)]">
                        <Music2 className="h-5 w-5 text-cyan-200" />
                      </span>
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-cyan-300/90">
                          {sonix.category}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {sonix.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono ${statusBadgeStyle(
                        sonix.statusTone
                      )}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      {sonix.status}
                    </span>
                  </div>

                  {/* Lightweight 60 FPS Reactive Flux Preview Strip */}
                  <div className="mt-5 rounded-2xl bg-[#070B16]/75 border border-white/[0.08] p-4 flex items-center justify-between gap-4 overflow-hidden relative">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-cyan-300/85">
                        FastAPI + Deno + 206 Range Proxy
                      </div>
                      <div className="text-xs text-slate-300 mt-0.5 truncate">
                        Reactive Water-Flux UI · Instant YT JSON Search · Collaborative Playlists
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="flex items-end gap-1 h-7 shrink-0"
                    >
                      {EQ_BARS.map((bar, idx) => (
                        <span
                          key={idx}
                          className="eq-bar w-1 rounded-full bg-gradient-to-t from-violet-400 via-blue-400 to-cyan-300"
                          style={
                            {
                              height: bar.h,
                              '--eq-dur': bar.dur,
                              '--eq-delay': bar.delay,
                            } as React.CSSProperties
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                    {sonix.summary}
                  </p>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {sonix.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/[0.05] border border-white/[0.09] px-2.5 py-1 text-[11px] font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Live Glass Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/[0.08]">
                  <div
                    className="flex flex-wrap items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={sonix.links[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-btn-primary rounded-full px-3.5 py-2 text-xs font-semibold text-white inline-flex items-center gap-1.5"
                    >
                      <Globe className="h-3.5 w-3.5 text-cyan-200" />
                      <span>Launch iOS / Web PWA</span>
                    </a>
                    <a
                      href={sonix.links[1].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-pill rounded-full px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/[0.11] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Download className="h-3.5 w-3.5 text-cyan-300" />
                      <span>Android APK</span>
                    </a>
                    <a
                      href={sonix.links[2].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-pill rounded-full px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.11] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-mono text-cyan-300/85 group-hover:text-cyan-200 transition-colors">
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* CARD 2: LARGE FLAGSHIP — THE ASHEN FACILITY (5 cols) */}
          <motion.div
            id="games-vfx"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.48, delay: 0.06 }}
            className="lg:col-span-5 scroll-mt-24"
          >
            <GlassCard
              role="button"
              tabIndex={0}
              onClick={() => onSelectProject(ashen)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(ashen);
                }
              }}
              className="rounded-3xl p-6 sm:p-7 h-full cursor-pointer group"
            >
              <div className="flex flex-col h-full justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="h-10 w-10 rounded-2xl bg-gradient-to-br from-rose-500/25 via-red-600/20 to-violet-600/25 border border-rose-400/35 flex items-center justify-center shadow-[0_0_24px_-6px_rgba(244,63,94,0.55)]">
                      <Gamepad2 className="h-5 w-5 text-rose-200" />
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono ${statusBadgeStyle(
                        ashen.statusTone
                      )}`}
                    >
                      <ShieldAlert className="h-3 w-3 text-rose-300" />
                      {ashen.status}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-rose-300/85">
                      1–4 Player Co-Op · Roblox Studio
                    </div>
                    <h3 className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                      {ashen.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {ashen.summary}
                  </p>

                  {/* 5 AI Archetypes Preview Strip */}
                  <div className="mt-4 rounded-2xl bg-[#090812]/75 border border-rose-400/15 p-3.5">
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-rose-300/80 mb-2">
                      5 Distinct AI Creature Archetypes
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(ashen.creatures ?? []).map((c) => (
                        <span
                          key={c.name}
                          className="rounded-lg bg-rose-500/10 border border-rose-400/20 px-2 py-0.5 text-[11px] font-mono text-rose-100/90"
                        >
                          {c.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between gap-2 border-t border-white/[0.08]">
                  <span className="text-[11px] font-mono text-slate-400">
                    PC · Mobile · Console
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-rose-300 group-hover:text-rose-200 transition-colors">
                    <span>Inspect Systems</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* CARD 3: FEATURED COMMUNITY — "vision" DISCORD SERVER & WEB HUB (4 cols) */}
          <motion.div
            id="community"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.48, delay: 0.08 }}
            className="lg:col-span-4 scroll-mt-24"
          >
            <GlassCard
              role="button"
              tabIndex={0}
              onClick={() => onSelectProject(visionCommunity)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(visionCommunity);
                }
              }}
              className="rounded-3xl p-6 h-full cursor-pointer group"
            >
              <div className="flex flex-col h-full justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="h-10 w-10 rounded-2xl bg-gradient-to-br from-violet-500/25 to-cyan-400/20 border border-violet-300/35 flex items-center justify-center shadow-[0_0_24px_-6px_rgba(124,58,237,0.65)]">
                      <Users className="h-5 w-5 text-violet-200" />
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-mono ${statusBadgeStyle(
                        visionCommunity.statusTone
                      )}`}
                    >
                      {visionCommunity.status}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-violet-300/85">
                      Featured Community
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-white tracking-tight">
                      &ldquo;vision&rdquo; Discord &amp; Web Hub
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {visionCommunity.summary}
                  </p>
                </div>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08]">
                  <div
                    className="flex flex-wrap items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={visionCommunity.links[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-btn-primary rounded-full px-3.5 py-1.5 text-xs font-semibold text-white inline-flex items-center gap-1.5"
                    >
                      <Globe className="h-3.5 w-3.5 text-cyan-200" />
                      <span>Visit Vision Hub</span>
                    </a>
                    <a
                      href={visionCommunity.links[1].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-pill rounded-full px-3 py-1.5 text-xs font-medium text-purple-100 hover:bg-purple-500/15 hover:border-purple-400/40 inline-flex items-center gap-1.5 transition-colors"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-purple-300" />
                      <span>Join vision</span>
                    </a>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-purple-300 group-hover:text-cyan-200 transition-colors">
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* CARD 4: VISION BOT — AI DISCORD BOT (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.48, delay: 0.12 }}
            className="lg:col-span-4"
          >
            <GlassCard
              role="button"
              tabIndex={0}
              onClick={() => onSelectProject(visionBot)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(visionBot);
                }
              }}
              className="rounded-3xl p-6 h-full cursor-pointer group"
            >
              <div className="flex flex-col h-full justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="h-10 w-10 rounded-2xl bg-gradient-to-br from-blue-500/25 to-cyan-400/20 border border-blue-300/35 flex items-center justify-center shadow-[0_0_24px_-6px_rgba(59,130,246,0.6)]">
                      <Bot className="h-5 w-5 text-blue-200" />
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-mono ${statusBadgeStyle(
                        visionBot.statusTone
                      )}`}
                    >
                      {visionBot.status}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-blue-300/85">
                      Python · Groq API · Discord.py
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-white tracking-tight">
                      {visionBot.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {visionBot.summary}
                  </p>
                </div>

                <div className="pt-3 flex items-center justify-between gap-2 border-t border-white/[0.08]">
                  <span className="text-[11px] font-mono text-slate-400">
                    Image &amp; Video AI · Allowlists
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-blue-300 group-hover:text-blue-200">
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* CARD 5: VFX & MOTION EDITS (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.48, delay: 0.16 }}
            className="lg:col-span-4"
          >
            <GlassCard
              role="button"
              tabIndex={0}
              onClick={() => onSelectProject(vfxEdits)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(vfxEdits);
                }
              }}
              className="rounded-3xl p-6 h-full cursor-pointer group"
            >
              <div className="flex flex-col h-full justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="h-10 w-10 rounded-2xl bg-gradient-to-br from-fuchsia-500/25 to-violet-500/25 border border-fuchsia-300/35 flex items-center justify-center shadow-[0_0_24px_-6px_rgba(217,70,239,0.55)]">
                      <Film className="h-5 w-5 text-fuchsia-200" />
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-mono ${statusBadgeStyle(
                        vfxEdits.statusTone
                      )}`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {vfxEdits.status}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-fuchsia-300/85">
                      After Effects · Premiere · Topaz AI
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-white tracking-tight">
                      {vfxEdits.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {vfxEdits.summary}
                  </p>
                </div>

                <div className="pt-3 flex items-center justify-between gap-2 border-t border-white/[0.08]">
                  {vfxEdits.links[0] ? (
                    <a
                      href={vfxEdits.links[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="liquid-btn-primary rounded-full px-3.5 py-1.5 text-xs font-semibold text-white inline-flex items-center gap-1.5"
                    >
                      <Film className="h-3.5 w-3.5 text-fuchsia-200" />
                      <span>TikTok Edits</span>
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-slate-400">
                      Custom CC · Reconstructions
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-fuchsia-300 group-hover:text-fuchsia-200">
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
