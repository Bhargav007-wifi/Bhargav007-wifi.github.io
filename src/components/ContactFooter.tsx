import React from 'react';
import { motion } from 'framer-motion';
import { Command, Copy, Github, Mail, MessageSquare } from 'lucide-react';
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
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="rounded-3xl p-7 sm:p-11 overflow-hidden">
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 border border-emerald-300/25 px-3 py-1 text-[11px] font-mono text-emerald-200 mb-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>{PROFILE.availability}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Let&apos;s build something{' '}
                  <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                    unforgettable
                  </span>
                  .
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  Need a high-craft web app, a custom Groq-powered Discord bot, a community hub, or
                  sharp 60 FPS VFX edits? Reach out directly below or drop into the{' '}
                  <span className="text-white font-semibold">{PROFILE.discordServerName}</span>{' '}
                  server.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 lg:max-w-md lg:justify-end">
                <button
                  type="button"
                  onClick={onCopyDiscord}
                  className="liquid-btn-primary rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer active:scale-95"
                >
                  <Copy className="h-4 w-4 text-cyan-200" />
                  <span>Copy Discord</span>
                </button>

                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="liquid-pill rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-100 hover:bg-white/[0.11] inline-flex items-center gap-2 transition-colors cursor-pointer active:scale-95"
                >
                  <Mail className="h-4 w-4 text-cyan-300" />
                  <span>Copy Email</span>
                </button>

                <a
                  href={PROFILE.discordInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-pill rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-100 hover:bg-white/[0.11] inline-flex items-center gap-2 transition-colors active:scale-95"
                >
                  <MessageSquare className="h-4 w-4 text-violet-300" />
                  <span>Join {PROFILE.discordServerName} Server</span>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-pill rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-100 hover:bg-white/[0.11] inline-flex items-center gap-2 transition-colors active:scale-95"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Minimal Footer */}
        <footer className="mt-10 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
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
