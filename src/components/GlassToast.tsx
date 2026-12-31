import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface GlassToastProps {
  message: string | null;
}

export const GlassToast: React.FC<GlassToastProps> = ({ message }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] pointer-events-none"
        >
          <div className="liquid-pill rounded-full px-4 py-2.5 flex items-center gap-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.6)]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40">
              <Check className="h-3 w-3" />
            </span>
            <span className="text-xs font-medium text-slate-100 whitespace-nowrap">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
