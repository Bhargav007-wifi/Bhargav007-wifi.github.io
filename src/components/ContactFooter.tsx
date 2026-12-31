import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Command,
  Copy,
  Film,
  Github,
  Globe,
  Mail,
  MessageSquare,
  Send,
  Users,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { FluxIntensity } from './FluidBackground';
import { GlassCard } from './GlassCard';

interface ContactFooterProps {
  intensity: FluxIntensity;
  onCopyDiscord: () => void;
  onCopyEmail: () => void;
  onOpenPalette: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  intensity,
  onCopyDiscord,
  onCopyEmail,
  onOpenPalette,
}) => {
  return (
    <section id="contact" className="relative pt-16 sm:pt-24 pb-12 px-4 sm:px-6 scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-cyan-400/10 border border-cyan-300/30 px-3 py-1 text-[11px] font-mono text-cyan-200 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              <span>{PROFILE.availability}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Get in Touch{' '}
              <span className="bg-gradient-to-r from-[#00F5FF] via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                / Ways to Contact Me
              </span>
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Fastest response on Discord or Email—whether you need a web app, custom Discord bot,
            community hub, or 60 FPS VFX edits.
          </p>
        </motion.div>

        {/* Dedicated Liquid-Glass Contact Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Card 1: Discord Direct Handle (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-6"
          >
            <GlassCard className="rounded-3xl p-6 h-full">
              <div className="flex flex-col h-full justify-between gap-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="h-11 w-11 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-500/30 border border-cyan-300/35 flex items-center justify-center shadow-[0_0_24px_-6px_rgba(0,245,255,0.55)]">
                      <MessageSquare className="h-5 w-5 text-cyan-200" />
                    </span>
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-300/90">
                        Discord · Direct DM
                      </div>
                      <div className="text-xl font-bold text-white tracking-tight mt-0.5 font-mono">
                        {PROFILE.discordUsername}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-400/10 border border-emerald-300/25 px-2.5 py-0.5 text-[10px] font-mono text-emerald-200">
                    Fastest
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Best channel for quick freelance briefs, bot commissions, game collaborations, or
                  custom edits.
                </p>

                <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onCopyDiscord}
                    className="liquid-btn-primary rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    <Copy className="h-3.5 w-3.5 text-cyan-200" />
                    <span>Copy Handle ({PROFILE.discordUsername})</span>
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Card 2: Email — Copy + Mailto (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="md:col-span-6"
          >
            <GlassCard className="rounded-3xl p-6 h-full">
              <div className="flex flex-col h-full justify-between gap-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="h-11 w-11 shrink-0 rounded-2xl bg-gradient-to-br from-purple-500/25 to-cyan-400/20 border border-purple-400/35 flex items-center justify-center shadow-[0_0_24px_-6px_rgba(168,85,247,0.55)]">
                      <Mail className="h-5 w-5 text-purple-200" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-purple-300/90">
                        Email · Inquiries
                      </div>
                      <div className="text-base sm:text-lg font-bold text-white tracking-tight mt-0.5 font-mono truncate">
                        {PROFILE.email}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Send project specs, timelines, or business inquiries directly to my inbox.
                </p>

                <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="liquid-btn-primary rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    <Copy className="h-3.5 w-3.5 text-cyan-200" />
                    <span>Copy Email</span>
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="liquid-pill rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-slate-100 hover:bg-white/[0.11] inline-flex items-center gap-2 transition-colors active:scale-95"
                  >
                    <Send className="h-3.5 w-3.5 text-purple-300" />
                    <span>Open Mail App</span>
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Card 3: vision Discord Server & Hub (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-4"
          >
            <GlassCard className="rounded-3xl p-5 sm:p-6 h-full">
              <div className="flex flex-col h-full justify-between gap-4">
                <div>
                  <span className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500/25 to-cyan-400/20 border border-purple-400/35 flex items-center justify-center">
                    <Users className="h-5 w-5 text-purple-200" />
                  </span>
                  <div className="mt-3.5 text-[11px] font-mono uppercase tracking-[0.14em] text-purple-300/85">
                    Community Server
                  </div>
                  <h3 className="mt-0.5 text-lg font-bold text-white">
                    {PROFILE.discordServerName} Discord Server
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
                    Hang out, test Vision Bot, or connect with our builders &amp; editors.
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center gap-2">
                  <a
                    href={PROFILE.discordInviteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-btn-primary rounded-full px-3.5 py-2 text-xs font-semibold text-white inline-flex items-center gap-1.5"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-cyan-200" />
                    <span>Join {PROFILE.discordServerName}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.visionHubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-pill rounded-full px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.11] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Globe className="h-3.5 w-3.5 text-cyan-300" />
                    <span>Vision Hub</span>
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Card 4: GitHub Profile (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="md:col-span-4"
          >
            <GlassCard className="rounded-3xl p-5 sm:p-6 h-full">
              <div className="flex flex-col h-full justify-between gap-4">
                <div>
                  <span className="h-10 w-10 rounded-2xl bg-white/[0.07] border border-white/[0.16] flex items-center justify-center">
                    <Github className="h-5 w-5 text-white" />
                  </span>
                  <div className="mt-3.5 text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-300/85">
                    Open Source &amp; Releases
                  </div>
                  <h3 className="mt-0.5 text-lg font-bold text-white">GitHub</h3>
                  <p className="mt-1.5 text-xs sm:text-sm font-mono text-slate-400">
                    @{PROFILE.githubHandle}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08]">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-pill rounded-full px-4 py-2 text-xs font-semibold text-slate-100 hover:bg-white/[0.12] hover:border-cyan-300/40 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Github className="h-3.5 w-3.5 text-cyan-300" />
                    <span>View GitHub Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Card 5: TikTok VFX Edits (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="md:col-span-4"
          >
            <GlassCard className="rounded-3xl p-5 sm:p-6 h-full">
              <div className="flex flex-col h-full justify-between gap-4">
                <div>
                  <span className="h-10 w-10 rounded-2xl bg-gradient-to-br from-fuchsia-500/25 to-purple-500/30 border border-fuchsia-400/35 flex items-center justify-center">
                    <Film className="h-5 w-5 text-fuchsia-200" />
                  </span>
                  <div className="mt-3.5 text-[11px] font-mono uppercase tracking-[0.14em] text-fuchsia-300/85">
                    TikTok · VFX &amp; Motion Edits
                  </div>
                  <h3 className="mt-0.5 text-lg font-bold text-white">TikTok Edits</h3>
                  <p className="mt-1.5 text-xs sm:text-sm font-mono text-slate-400">
                    {PROFILE.tiktokHandle}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08]">
                  <a
                    href={PROFILE.editsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-pill rounded-full px-4 py-2 text-xs font-semibold text-slate-100 hover:bg-purple-500/15 hover:border-purple-400/45 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Film className="h-3.5 w-3.5 text-fuchsia-300" />
                    <span>Watch Edits on TikTok</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-full bg-white/[0.06] border border-white/[0.14] flex items-center justify-center text-[10px] font-bold text-white">
              {PROFILE.monogram}
            </span>
            <span>
              © {new Date().getFullYear()} {PROFILE.displayName} · Liquid Glass &amp; Fluid Flux
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-400">
              Flux: <span className="text-cyan-300 capitalize">{intensity}</span>
            </span>
            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <Command className="h-3 w-3 text-cyan-300" />
              <span>K Palette</span>
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
};
