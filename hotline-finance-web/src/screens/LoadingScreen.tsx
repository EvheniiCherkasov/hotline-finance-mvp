import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onNext }: { onNext: () => void }) {
  const [textIndex, setTextIndex] = useState(0);
  const loadingTexts = [
    "Аналізуємо 20+ страхових компаній...",
    "Шукаємо найкращу ціну для вас...",
    "Порівнюємо покриття та бонуси...",
    "Майже готово..."
  ];

  useEffect(() => {
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 2500);

    const timer = setTimeout(onNext, 10000);
    return () => {
      clearInterval(textInterval);
      clearTimeout(timer);
    };
  }, [onNext]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-[#F9F5F0] p-8">
      <div className="relative w-48 h-48 mb-8">
        {/* Animated Mascot Placeholder */}
        <motion.div
           animate={{ 
             y: [0, -10, 0],
             scale: [1, 1.02, 1]
           }}
           transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
           className="w-full h-full bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-white"
        >
           <div className="text-6xl">🐗</div>
        </motion.div>
        
        {/* Particle animations */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#F5A623] rounded-full"
            animate={{
              x: [0, (i % 2 === 0 ? 40 : -40), (i % 2 === 0 ? 60 : -60)],
              y: [0, -40, -80],
              opacity: [0, 1, 0]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
            style={{ left: '50%', top: '50%' }}
          />
        ))}
      </div>

      <div className="h-12 overflow-hidden flex items-center justify-center mb-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={textIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="text-base font-bold text-[#333333] text-center max-w-[240px]"
          >
            {loadingTexts[textIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Thin Animated Progress Bar */}
      <div className="w-48 h-[3px] bg-[#E8E8E8] rounded-full relative overflow-hidden">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-[#F5A623] w-1/2 rounded-full"
        />
      </div>
    </div>
  );
}
