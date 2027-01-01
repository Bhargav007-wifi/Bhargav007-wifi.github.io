import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface ZineToastProps {
  message: string | null;
}

export const ZineToast: React.FC<ZineToastProps> = ({ message }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, rotate: -2, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, rotate: -1, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 460, damping: 28 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] pointer-events-none"
        >
          <div className="bg-[#FFE600] text-[#0A0A0B] border-[3px] border-[#0A0A0B] px-5 py-2.5 shadow-[6px_6px_0_#E60026] flex items-center gap-3 whitespace-nowrap">
            <span className="bg-[#E60026] text-[#F5F5F0] px-1.5 py-0.5 text-[10px] font-mono font-bold tracking-wider">
              COPIED
            </span>
            <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wide">
              {message}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
