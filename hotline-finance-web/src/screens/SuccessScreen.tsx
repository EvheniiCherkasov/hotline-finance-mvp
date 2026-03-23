import { motion } from 'framer-motion';
import { Download, Share2, Star } from 'lucide-react';

export default function SuccessScreen({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex-1 flex flex-col bg-[#F9F5F0] min-h-screen items-center justify-center p-6 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 12 }}
        className="mb-8 relative"
      >
        {/* SD Optimization: Maskot Moment of Delight */}
        <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-[#4CAF50] mb-4 overflow-hidden mx-auto">
           <div className="text-6xl animate-bounce">🐗</div>
        </div>
        <div className="absolute -top-2 -right-2 bg-[#F5A623] text-white p-2 rounded-full shadow-lg">
           <Star size={24} fill="white" />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-3 mb-12"
      >
        <h1 className="text-3xl font-black text-[#1A1A1A]">Готово!</h1>
        <p className="text-lg font-bold text-[#2E7D32]">Ваша автівка під захистом.</p>
        <p className="text-[14px] text-[#666666] leading-relaxed max-w-[280px] mx-auto">
          Поліс уже в базі МТСБУ та надісланий на вашу пошту. Він також з'явиться в Дії протягом години.
        </p>
      </motion.div>

      <div className="w-full space-y-4 max-w-sm">
        <button className="w-full bg-[#1A1A1A] text-white py-4 rounded-xl flex items-center justify-center gap-3 font-bold shadow-lg shadow-black/10 active:scale-[0.98] transition-all">
          <Download size={20} />
          Завантажити поліс
        </button>
        
        <div className="grid grid-cols-2 gap-3">
           <button className="bg-white border border-[#E0E0E0] text-[#333] py-4 rounded-xl flex items-center justify-center gap-2 font-bold active:bg-slate-50 transition-all">
             <Share2 size={18} /> Поділитись
           </button>
           <button 
             onClick={onReset}
             className="bg-white border border-[#E0E0E0] text-[#333] py-4 rounded-xl flex items-center justify-center gap-2 font-bold active:bg-slate-50 transition-all"
           >
             До головної
           </button>
        </div>
      </div>

      <div className="mt-12 flex items-center gap-2 text-[#999999] text-[12px] font-bold uppercase tracking-widest">
         Дякуємо, що ви з нами <span className="text-[#F5A623]">❤</span>
      </div>
    </div>
  );
}
