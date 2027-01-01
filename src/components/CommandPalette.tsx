import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/profile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopy: (value: string, label: string) => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectProject,
  onCopy,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const jump = (id: string) => {
      onClose();
      const el = document.querySelector(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };
    const openUrl = (href: string) => {
      onClose();
      window.open(href, '_blank', 'noopener,noreferrer');
    };

    const sonix = PROJECTS.find((p) => p.id === 'sonix')!;

    return [
      {
        id: 'sonix-pwa',
        group: 'SONIX',
        label: 'LAUNCH SONIX iOS / WEB PWA ⚡',
        hint: 'PWA',
        run: () => openUrl('https://bhargav007-wifi.github.io/Sonix/'),
      },
      {
        id: 'sonix-win',
        group: 'SONIX',
        label: 'DOWNLOAD SONIX WINDOWS (.EXE) ↓',
        hint: 'WIN64',
        run: () => openUrl('https://github.com/Bhargav007-wifi/Sonix/releases/download/latest/Sonix-Windows.exe'),
      },
      {
        id: 'sonix-apk',
        group: 'SONIX',
        label: 'DOWNLOAD SONIX ANDROID APK ↓',
        hint: 'APK',
        run: () => openUrl('https://github.com/Bhargav007-wifi/Sonix/releases/download/latest/Sonix-Android.apk'),
      },
      {
        id: 'vision-hub',
        group: 'VISION',
        label: 'VISIT VISION HUB WEBSITE ↗',
        hint: 'WEB',
        run: () => openUrl(PROFILE.visionHubUrl),
      },
      {
        id: 'vision-discord',
        group: 'VISION',
        label: 'JOIN VISION DISCORD SERVER ⚡',
        hint: 'DISCORD',
        run: () => openUrl(PROFILE.discordInviteUrl),
      },
      {
        id: 'copy-discord',
        group: 'CONTACT',
        label: `COPY DISCORD HANDLE (${PROFILE.discordUsername})`,
        hint: 'COPY',
        run: () => {
          onClose();
          onCopy(PROFILE.discordUsername, `DISCORD: ${PROFILE.discordUsername}`);
        },
      },
      {
        id: 'copy-email',
        group: 'CONTACT',
        label: `COPY EMAIL (${PROFILE.email})`,
        hint: 'COPY',
        run: () => {
          onClose();
          onCopy(PROFILE.email, `EMAIL: ${PROFILE.email}`);
        },
      },
      ...PROJECTS.map((proj) => ({
        id: `dossier-${proj.id}`,
        group: 'DOSSIERS',
        label: `OPEN FILE // ${proj.fileNo} — ${proj.title}`,
        hint: proj.kanji,
        run: () => {
          onClose();
          onSelectProject(proj);
        },
      })),
      {
        id: 'jump-projects',
        group: 'NAV',
        label: 'JUMP TO [01/ PROJECTS]',
        hint: '#projects',
        run: () => jump('#projects'),
      },
      {
        id: 'jump-archive',
        group: 'NAV',
        label: 'JUMP TO [02/ ARCHIVE]',
        hint: '#archive',
        run: () => jump('#archive'),
      },
      {
        id: 'jump-services',
        group: 'NAV',
        label: 'JUMP TO [03/ SERVICES]',
        hint: '#services',
        run: () => jump('#services'),
      },
      {
        id: 'jump-contact',
        group: 'NAV',
        label: 'JUMP TO [04/ CONTACT]',
        hint: '#contact',
        run: () => jump('#contact'),
      },
      {
        id: 'sonix-repo',
        group: 'SONIX',
        label: 'OPEN SONIX GITHUB REPOSITORY ↗',
        hint: sonix.fileNo,
        run: () => openUrl('https://github.com/Bhargav007-wifi/Sonix'),
      },
    ];
  }, [onClose, onCopy, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, filtered, selectedIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-[#0A0A0B]/90 halftone-dark flex items-start justify-center pt-[10vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 460, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#0A0A0B] border-[4px] border-[#FFE600] shadow-[8px_8px_0_#E60026]"
          >
            {/* Terminal Header */}
            <div className="bg-[#FFE600] text-[#0A0A0B] px-4 py-2 flex items-center justify-between border-b-[3px] border-[#0A0A0B]">
              <span className="font-mono text-xs font-bold tracking-widest">
                REBEL TERMINAL // QUICK JUMP
              </span>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#0A0A0B] text-[#F5F5F0] px-2 py-0.5 font-mono text-xs font-bold hover:bg-[#E60026] cursor-pointer"
              >
                [ ESC ]
              </button>
            </div>

            {/* Search Input */}
            <div className="border-b-[2px] border-[#F5F5F0]/30 px-4 py-3 flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-[#E60026]">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="TYPE COMMAND (SONIX, WINDOWS, VISION, DISCORD)..."
                className="w-full bg-transparent text-[#F5F5F0] placeholder:text-[#F5F5F0]/40 font-mono text-xs sm:text-sm font-bold uppercase focus:outline-none"
              />
            </div>

            {/* Results */}
            <div className="max-h-[55dvh] overflow-y-auto divide-y divide-[#F5F5F0]/15">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-[#F5F5F0]/60">
                  NO MATCHING COMMANDS FOUND.
                </div>
              ) : (
                filtered.map((action, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={action.run}
                      className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#E60026] text-[#F5F5F0]'
                          : 'bg-[#0A0A0B] text-[#F5F5F0] hover:bg-[#17171C]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`shrink-0 px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                            active
                              ? 'bg-[#FFE600] text-[#0A0A0B]'
                              : 'bg-[#1F1F26] text-[#FFE600]'
                          }`}
                        >
                          {action.group}
                        </span>
                        <span className="font-mono text-xs font-bold truncate">
                          {action.label}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] font-bold opacity-80">
                        [{action.hint}]
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
