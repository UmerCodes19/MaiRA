import { motion } from 'framer-motion';
import { useEffect } from 'react';
import './SlideTray.css';


export default function SideTray({ side, isOpen, onClose, children }) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        if (!document.querySelector(`.side-tray.${side}:hover`)) {
          onClose();
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, side, onClose]);

  return (
    <motion.div
      className={`glass-panel side-tray ${side}`}
      initial={{ x: side === 'left' ? '-100%' : '100%' }}
      animate={{ x: isOpen ? '0' : (side === 'left' ? '-100%' : '100%') }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      onMouseLeave={onClose}
    >
      {children || (
        <div className="tray-content">
          <h2 className="cyber-text">{side === 'left' ? 'SETTINGS' : 'TOOLS'}</h2>
          {/* Add your content here */}
        </div>
      )}
    </motion.div>
  );
}