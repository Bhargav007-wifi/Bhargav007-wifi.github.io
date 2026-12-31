import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Globe,
  MessageSquare,
  Skull,
  X,
} from 'lucide-react';
import type { ProjectItem, ProjectLink } from '../data/profile';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const renderLinkIcon = (kind?: ProjectLink['kind']) => {
  switch (kind) {
    case 'pwa':
      return <Globe className="h-4 w-4 text-cyan-200" />;
    case 'download':
      return <Download className="h-4 w-4 text-cyan-300" />;
    case 'github':
      return <Github className="h-4 w-4" />;
    case 'discord':
      return <MessageSquare className="h-4 w-4 text-violet-200" />;
    default:
      return <ExternalLink className="h-4 w-4" />;
  }
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass w-full max-w-2xl max-h-[88dvh] overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-[0_36px_100px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-300/90">
                    {project.category}
                  </span>
                  {project.status && (
                    <span className="rounded-full bg-white/[0.08] border border-white/[0.14] px-2.5 py-0.5 text-[10px] font-mono text-slate-200">
                      {project.status}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="h-9 w-9 shrink-0 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/[0.14] text-slate-300 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Overview */}
            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-slate-200/95">
              {project.modalIntro}
            </p>

            {/* Key Highlights */}
            <div className="mt-6">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400 mb-3">
                Key Highlights
              </div>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="h-4 w-4 text-cyan-300 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture Notes (if present) */}
            {project.architectureNotes && project.architectureNotes.length > 0 && (
              <div className="mt-6 rounded-2xl bg-white/[0.035] border border-white/[0.09] p-4">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-200/90 mb-2.5">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>Modular Server-Authoritative Architecture</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                  {project.architectureNotes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Creature Archetypes Roster (THE ASHEN FACILITY) */}
            {project.creatures && project.creatures.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-rose-300/90 mb-3">
                  <Skull className="h-3.5 w-3.5" />
                  <span>5 AI Creature Archetypes</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.creatures.map((creature) => (
                    <div
                      key={creature.name}
                      className="rounded-2xl bg-rose-500/[0.06] border border-rose-400/20 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">{creature.name}</span>
                        <span className="text-[10px] font-mono text-rose-200/80">
                          {creature.role}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {creature.behavior}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Tags */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/[0.06] border border-white/[0.11] px-3 py-1 text-[11px] font-mono text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Direct Links */}
            {project.links.length > 0 && (
              <div className="mt-7 pt-5 border-t border-white/[0.09] flex flex-wrap items-center gap-2.5">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      link.primary
                        ? 'liquid-btn-primary rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2'
                        : 'liquid-pill rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-100 hover:bg-white/[0.11] inline-flex items-center gap-2 transition-colors'
                    }
                  >
                    {renderLinkIcon(link.kind)}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
