import { motion } from 'framer-motion';

const Mascot = ({ className = '', animate = true }: { className?: string; animate?: boolean }) => {
  return (
    <motion.div
      className={`relative flex items-center justify-center ${className}`}
      animate={animate ? {
        y: [0, -10, 0],
      } : {}}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Body */}
        <ellipse cx="60" cy="70" rx="45" ry="35" fill="#E2E8F0" />
        <ellipse cx="60" cy="70" rx="40" ry="30" fill="#F8FAFC" />
        
        {/* Head */}
        <circle cx="60" cy="45" r="30" fill="#E2E8F0" />
        <circle cx="60" cy="45" r="28" fill="#F1F5F9" />
        
        {/* Ears */}
        <path d="M40 25L30 15L35 30Z" fill="#CBD5E1" />
        <path d="M80 25L90 15L85 30Z" fill="#CBD5E1" />
        
        {/* Eyes */}
        <circle cx="50" cy="45" r="3" fill="#1E293B" />
        <circle cx="70" cy="45" r="3" fill="#1E293B" />
        
        {/* Snout */}
        <ellipse cx="60" cy="55" rx="12" ry="8" fill="#E2E8F0" />
        <circle cx="55" cy="55" r="2" fill="#94A3B8" />
        <circle cx="65" cy="55" r="2" fill="#94A3B8" />
        
        {/* Legs */}
        <rect x="35" y="95" width="10" height="15" rx="5" fill="#CBD5E1" />
        <rect x="75" y="95" width="10" height="15" rx="5" fill="#CBD5E1" />
      </svg>
      {/* Sparkles */}
      {animate && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div 
            className="absolute top-0 right-0 w-2 h-2 bg-hot-pink rounded-full"
            animate={{ scale: [0, 1.2, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
          />
          <motion.div 
            className="absolute bottom-10 left-0 w-3 h-3 bg-hot-orange rounded-full"
            animate={{ scale: [0, 1.2, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.8 }}
          />
        </motion.div>
      )}
    </motion.div>
  );
};

export default Mascot;
