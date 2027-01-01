import { useCallback, useEffect, useRef, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import { VfxArchiveSection } from './components/VfxArchiveSection';
import { ZineToast } from './components/ZineToast';
import { PROFILE, type ProjectItem } from './data/profile';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const copyText = useCallback(
    async (value: string, successLabel: string) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const ta = document.createElement('textarea');
          ta.value = value;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showToast(successLabel);
      } catch {
        showToast(value);
      }
    },
    [showToast]
  );

  // Global Cmd+K / Ctrl+K shortcut for Rebel Terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSelectedProject(null);
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyDiscord = useCallback(
    () => copyText(PROFILE.discordUsername, `DISCORD: ${PROFILE.discordUsername}`),
    [copyText]
  );

  const handleCopyEmail = useCallback(
    () => copyText(PROFILE.email, `EMAIL: ${PROFILE.email}`),
    [copyText]
  );

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#0A0A0B] text-[#F5F5F0] overflow-x-hidden">
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main className="relative z-10 w-full overflow-x-hidden">
        <Hero
          onCopyDiscord={handleCopyDiscord}
          onSelectProject={setSelectedProject}
        />
        <VfxArchiveSection onSelectProject={setSelectedProject} />
        <ServicesSection />
        <ContactFooter
          onCopyDiscord={handleCopyDiscord}
          onCopyEmail={handleCopyEmail}
          onOpenPalette={() => setPaletteOpen(true)}
        />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setSelectedProject}
        onCopy={copyText}
      />

      <ZineToast message={toastMessage} />
    </div>
  );
}
