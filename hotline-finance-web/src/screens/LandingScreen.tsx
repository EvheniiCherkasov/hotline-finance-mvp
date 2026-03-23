import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, ArrowRight } from 'lucide-react';

interface LandingScreenProps {
  onNext: (plate: string) => void;
}

export default function LandingScreen({ onNext }: LandingScreenProps) {
  const [plate, setPlate] = useState('');
  const isValid = plate.length >= 3;

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Hero Section - Design 2.0+ Fine-tuned */}
      <section className="relative pt-12 pb-16 px-6">
        <div className="text-center mb-8">
           <h1 className="text-[28px] font-bold text-[#1A1A1A] leading-tight mb-2">Автоцивілка онлайн</h1>
           <p className="text-base text-[#666666]">Порівнюй та купуй найвигідніше ОСЦПВ</p>
        </div>

        <div className="premium-card !p-6 space-y-6">
          <div className="relative">
            <label className="text-[12px] text-[#666666] mb-1 block">Номерний знак</label>
            <input 
              type="text"
              placeholder="AA 1234 AA"
              value={plate}
              onChange={(e) => setPlate(e.target.value.toUpperCase())}
              className="w-full border border-[#E0E0E0] focus:border-[#F5A623] rounded-lg py-4 px-4 text-xl font-bold transition-all placeholder:text-[#999999] uppercase tracking-widest outline-none"
            />
            <div className="absolute right-4 bottom-4 text-[#CCCCCC]">
               <Search size={22} />
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            disabled={!isValid}
            onClick={() => onNext(plate)}
            className={`w-full rounded-xl py-4 text-lg font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              isValid ? 'gradient-bg shadow-cta' : 'bg-[#F5A623] opacity-50 text-white cursor-not-allowed'
            }`}
          >
            Розрахувати вартість
            <ArrowRight size={20} />
          </motion.button>
          
          <p className="text-center text-[12px] text-[#666666]">
            Займе до 30 секунд · Без реєстрації
          </p>
        </div>

        <button className="w-full mt-6 text-[12px] text-[#999999] underline decoration-[#999999] underline-offset-4 text-center block">
          Розрахунок за параметрами
        </button>
      </section>

      {/* 3-Step Guide Mini */}
      <section className="px-6 py-8 border-t border-[#E8E8E8]">
        <div className="flex justify-between items-start">
           {[
             { step: 1, label: 'Вводите\nномер' },
             { step: 2, label: 'Порівнюємо\nціни' },
             { step: 3, label: 'Обираєте і\nкупуєте' }
           ].map((item) => (
             <div key={item.step} className="flex flex-col items-center gap-2 flex-1">
                <div className="w-6 h-6 rounded-full border border-[#1A1A1A] flex items-center justify-center text-[10px] font-bold text-[#1A1A1A]">
                  {item.step}
                </div>
                <span className="text-[10px] text-[#333333] font-medium text-center whitespace-pre-line leading-tight">
                  {item.label}
                </span>
             </div>
           ))}
        </div>
      </section>

      {/* Trust Block (H-14 Equivalent) */}
      <section className="px-6 py-8 bg-white flex justify-between border-t border-[#E8E8E8]">
        <div className="flex flex-col items-center gap-2">
           <div className="text-[10px] font-black text-[#1A1A1A] px-2 py-0.5 border border-[#E0E0E0] rounded">МТСБУ</div>
           <span className="text-[10px] text-[#333333] font-bold">Реєстрація в МТСБУ</span>
        </div>
        <div className="flex flex-col items-center gap-2">
           <div className="text-[10px] font-black text-white bg-[#4A6CF7] px-2 py-0.5 rounded uppercase">ID.GOV.UA</div>
           <span className="text-[10px] text-[#333333] font-bold">Офіційна ідентифікація</span>
        </div>
        <div className="flex flex-col items-center gap-2">
           <Shield size={16} className="text-[#2E7D32]" />
           <span className="text-[10px] text-[#333333] font-bold">500 000+ полісів</span>
        </div>
      </section>

      <footer className="mt-auto py-6 px-6 bg-white border-t border-[#F5F5F5] text-center">
        <div className="text-[10px] font-bold text-[#CCCCCC] uppercase tracking-[0.3em]">Hotline Finance</div>
      </footer>
    </div>
  );
}
