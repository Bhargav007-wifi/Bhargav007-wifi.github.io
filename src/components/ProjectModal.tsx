import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../data/profile';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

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
          aria-labelledby="dossier-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-[#0A0A0B]/92 halftone-dark flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          {/* Persona 5 Calling Card / Dossier Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 28, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20, rotate: 1 }}
            transition={{ type: 'spring', stiffness: 440, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col bg-[#0A0A0B] text-[#F5F5F0] border-[4px] border-[#F5F5F0] shadow-[10px_10px_0_#E60026]"
          >
            {/* Slanted Crimson/Yellow Header Banner */}
            <div className="relative bg-[#E60026] text-[#F5F5F0] border-b-[4px] border-[#F5F5F0] px-5 sm:px-7 py-4 sm:py-5 shrink-0 overflow-hidden halftone-ink">
              {/* Diagonal yellow stripe accent */}
              <div
                className="pointer-events-none absolute -right-8 -top-2 w-44 h-full bg-[#FFE600] -skew-x-12 border-l-[4px] border-[#0A0A0B] hidden sm:block"
                aria-hidden="true"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="bg-[#0A0A0B] text-[#FFE600] border-[2px] border-[#FFE600] px-2.5 py-0.5 font-mono text-xs font-bold tracking-widest">
                      FILE // {project.fileNo}
                    </span>
                    <span className="bg-[#FFE600] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-2 py-0.5 font-mono text-xs font-bold">
                      {project.kanji}
                    </span>
                    <span className="bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider">
                      {project.status}
                    </span>
                  </div>

                  <h2
                    id="dossier-modal-title"
                    className="font-display text-3xl sm:text-4xl tracking-wider leading-none text-[#F5F5F0] drop-shadow-[3px_3px_0_#0A0A0B]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-1.5 font-mono text-[11px] font-bold text-[#FFE600] bg-[#0A0A0B] inline-block px-2 py-0.5 tracking-wider">
                    {project.subtitle}
                  </p>
                </div>

                {/* Sharp Square [ X ] Close Button */}
                <button
                  type="button"
                  onClick={onClose}
                  className="zine-snap shrink-0 bg-[#0A0A0B] text-[#F5F5F0] border-[3px] border-[#F5F5F0] px-3 py-2 font-mono text-sm font-bold shadow-[4px_4px_0_#000000] hover:bg-[#FFE600] hover:text-[#0A0A0B] hover:border-[#0A0A0B] cursor-pointer"
                  aria-label="Close Dossier"
                >
                  [ X ]
                </button>
              </div>
            </div>

            {/* Scrollable Dossier Body */}
            <div className="overflow-y-auto px-5 sm:px-7 py-6 space-y-6">
              {/* Intro Brief */}
              <div className="bg-[#141418] border-[2px] border-[#FFE600] p-4 shadow-[4px_4px_0_#E60026]">
                <div className="font-mono text-[10px] font-bold text-[#FFE600] tracking-widest mb-1.5">
                  DOSSIER BRIEF // {project.category}
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#F5F5F0]/90 font-medium">
                  {project.modalIntro}
                </p>
              </div>

              {/* Numbered Technical Callouts (ZERO Checkmarks) */}
              <div>
                <div className="inline-block bg-[#FFE600] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-2.5 py-0.5 font-mono text-xs font-bold mb-3">
                  KEY SYSTEMS // TECHNICAL CALLOUTS
                </div>
                <div className="space-y-2.5">
                  {project.highlights.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 bg-[#121216] border-[2px] border-[#F5F5F0]/35 p-3"
                    >
                      <span className="shrink-0 bg-[#E60026] text-[#F5F5F0] px-2 py-0.5 font-mono text-xs font-bold">
                        0{idx + 1} —
                      </span>
                      <p className="text-xs sm:text-sm text-[#F5F5F0]/90 leading-relaxed font-medium">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional Architecture Notes */}
              {project.architectureNotes && project.architectureNotes.length > 0 && (
                <div>
                  <div className="inline-block bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-2.5 py-0.5 font-mono text-xs font-bold mb-3">
                    ARCHITECTURE NOTES
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.architectureNotes.map((note, idx) => (
                      <div
                        key={note}
                        className="bg-[#0A0A0B] border-[2px] border-[#FFE600]/75 p-3 font-mono text-xs text-[#F5F5F0]/85 leading-relaxed"
                      >
                        <span className="text-[#FFE600] font-bold">ARC-0{idx + 1} // </span>
                        {note}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Optional Creature Threat Roster (THE ASHEN FACILITY) */}
              {project.creatures && project.creatures.length > 0 && (
                <div>
                  <div className="inline-block bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#F5F5F0] px-2.5 py-0.5 font-mono text-xs font-bold mb-3">
                    CONTAINMENT THREATS // 5 AI ARCHETYPES
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.creatures.map((creature, idx) => (
                      <div
                        key={creature.name}
                        className="bg-[#141418] border-[2px] border-[#E60026] p-3 shadow-[3px_3px_0_#000000]"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-display text-lg tracking-wider text-[#F5F5F0]">
                            0{idx + 1} // {creature.name}
                          </span>
                          <span className="bg-[#FFE600] text-[#0A0A0B] px-1.5 py-0.5 font-mono text-[9px] font-bold">
                            {creature.role}
                          </span>
                        </div>
                        <p className="text-xs text-[#F5F5F0]/80 leading-snug">{creature.behavior}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sharp Square Stack Tags */}
              <div>
                <div className="font-mono text-[11px] font-bold text-[#F5F5F0]/60 mb-2 tracking-widest">
                  STACK // RUNTIME TAGS
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#FFE600] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Footer (Includes Windows .EXE right next to Android APK for Sonix!) */}
            <div className="shrink-0 bg-[#141418] border-t-[3px] border-[#F5F5F0] px-5 sm:px-7 py-4">
              {project.links.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.links.map((link) => {
                    const toneClass =
                      link.tone === 'crimson'
                        ? 'bg-[#E60026] text-[#F5F5F0] border-[#F5F5F0] shadow-[4px_4px_0_#000000] hover:bg-[#F5F5F0] hover:text-[#0A0A0B] hover:border-[#0A0A0B]'
                        : link.tone === 'yellow'
                        ? 'bg-[#FFE600] text-[#0A0A0B] border-[#0A0A0B] shadow-[4px_4px_0_#E60026] hover:bg-[#F5F5F0]'
                        : link.tone === 'paper'
                        ? 'bg-[#F5F5F0] text-[#0A0A0B] border-[#0A0A0B] shadow-[4px_4px_0_#000000] hover:bg-[#FFE600]'
                        : 'bg-[#0A0A0B] text-[#F5F5F0] border-[#F5F5F0] shadow-[4px_4px_0_#FFE600] hover:bg-[#E60026] hover:border-[#0A0A0B]';
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`zine-snap inline-flex items-center justify-center border-[2px] px-3.5 py-2.5 font-mono text-xs font-bold tracking-wider ${toneClass}`}
                      >
                        [ {link.label} ]
                      </a>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                  <span className="text-[#FFE600] font-bold">
                    STATUS // CLASSIFIED PLAYTEST IN DEVELOPMENT
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    className="zine-snap bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-4 py-2 font-bold hover:bg-[#FFE600] cursor-pointer"
                  >
                    [ CLOSE DOSSIER ]
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
