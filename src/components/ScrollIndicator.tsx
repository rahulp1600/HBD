import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface ScrollIndicatorProps {
  label: string;
  onClick?: () => void;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({ label, onClick }) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col items-center gap-0.5 focus:outline-none active:scale-95 transition-transform"
      aria-label={label}
    >
      <span className="comic-scroll text-xl sm:text-2xl -rotate-3 transition-transform group-hover:scale-105">
        {label}
      </span>

      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown
          className="w-5 h-5 text-yellow-300"
          strokeWidth={3}
          style={{ filter: 'drop-shadow(2px 2px 0 #000) drop-shadow(1px 1px 0 #dc2626)' }}
        />
      </motion.div>
    </motion.button>
  );
};
