import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, HelpCircle } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

export default function CO3aScreen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="flex-1 flex flex-col bg-[#F9F5F0] min-h-screen">
      <CheckoutHeader onBack={onBack} step={3} />
      
      <div className="p-6 space-y-6 overflow-y-auto no-scrollbar pb-32">
        <h2 className="text-[18px] font-bold text-[#1A1A1A]">Дані страхувальника (покупця):</h2>

        {/* H-16: ID.GOV.UA Integration - Primary CTA */}
        <button 
          onClick={onNext}
          className="w-full bg-white border border-[#4A6CF7] text-[#4A6CF7] rounded-lg py-3 flex items-center justify-center gap-2 font-bold active:bg-blue-50 transition-colors mb-4"
        >
          <div className="w-6 h-6 bg-[#4A6CF7]/10 rounded flex items-center justify-center">
             <span className="text-[10px] font-black italic">ID</span>
          </div>
          Заповнити через ID.GOV.UA
        </button>

        <div className="flex items-center gap-4">
           <div className="h-px flex-1 bg-[#E0E0E0]" />
           <span className="text-[12px] text-[#999999] uppercase tracking-widest font-bold">Або вручну</span>
           <div className="h-px flex-1 bg-[#E0E0E0]" />
        </div>

        <div className="premium-card !p-5">
           <div className="flex items-center gap-2 mb-6">
              <span className="text-xl">🇺🇦</span>
              <span className="text-[12px] text-[#666666]">Поля заповнюються українською</span>
              <HelpCircle size={14} className="text-[#CCCCCC]" />
           </div>

           <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">ПІБ (як у паспорті)</label>
                <input required defaultValue="Черкасов Євгеній Сергійович" className="w-full bg-transparent text-base font-normal outline-none" />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#E8E8E8] flex items-center justify-center text-[#333333]">?</button>
              </div>

              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Дата народження</label>
                <input required type="text" defaultValue="26.06.1997" className="w-full bg-transparent text-base font-normal outline-none" />
              </div>

              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">ІПН (РНОКПП)</label>
                <input required type="number" defaultValue="3560601659" className="w-full bg-transparent text-base font-normal outline-none" />
                <button type="button" onClick={() => setShowTooltip(!showTooltip)} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#E8E8E8] flex items-center justify-center text-[#333333]">?</button>
                
                {/* H-01: Enhanced IPN Tooltip */}
                <AnimatePresence>
                  {showTooltip && (
                    <motion.div 
                      key="tooltip"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-full left-0 right-0 z-50 mb-4 bg-[#333333] text-white p-5 rounded-xl shadow-2xl"
                    >
                      <h4 className="font-bold text-sm mb-2">Навіщо потрібен ІПН?</h4>
                      <p className="text-[12px] leading-relaxed opacity-80 mb-3">Потрібен для укладання договору за законодавством України. Дані захищені SSL-шифруванням.</p>
                      <button className="text-[#F5A623] text-[11px] font-bold">Де знайти ІПН? →</button>
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-[#333333]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#F5A623] hover:bg-[#E8941C] text-white py-4 rounded-xl text-base font-bold uppercase tracking-widest shadow-cta transition-all"
              >
                ПРОДОВЖИТИ
              </button>
           </form>
        </div>

        {/* T-01: Trust signal */}
        <div className="flex flex-col items-center gap-2 py-4">
           <div className="flex items-center gap-2 text-[#2E7D32]">
              <ShieldCheck size={16} />
              <span className="text-[12px] font-bold">100% безпечна передача</span>
           </div>
           <p className="text-[11px] text-[#999999]">Дані захищені SSL-шифруванням</p>
        </div>
      </div>
    </div>
  );
}
