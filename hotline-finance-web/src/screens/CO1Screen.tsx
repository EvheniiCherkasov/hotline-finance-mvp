import { motion } from 'framer-motion';
// import { ChevronRight } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

export default function CO1Screen({ onNext, onBack, plate }: { onNext: () => void; onBack: () => void; plate: string }) {
  return (
    <div className="flex-1 flex flex-col bg-[#F9F5F0] min-h-screen">
      <CheckoutHeader onBack={onBack} step={1} />
      
      <div className="p-6 flex-1 flex flex-col items-center">
        <div className="w-full mb-8 pt-4">
           {/* H-20: Badge style KA8779IO */}
           <div className="bg-white border-2 border-[#1A1A1A] rounded-lg overflow-hidden flex items-center shadow-lg">
              <div className="w-10 bg-[#005BBB] self-stretch flex flex-col items-center justify-center py-2 gap-0.5">
                 <div className="w-6 h-4 bg-[#FFD700] rounded-[1px]" />
                 <span className="text-[10px] font-black text-white">UA</span>
              </div>
              <div className="flex-1 py-5 px-6 text-center">
                 <span className="text-3xl font-bold tracking-[0.2em] text-[#1A1A1A] font-mono">
                   { (plate || 'KA8779IO').toUpperCase() }
                 </span>
              </div>
              <div className="w-12 bg-white flex items-center justify-center border-l border-[#E0E0E0]">
                 <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center grayscale">
                   <img src="https://www.car-logos.org/wp-content/uploads/2011/09/skoda.png" className="w-6 opacity-30" alt="logo" />
                 </div>
              </div>
           </div>
           
           <div className="mt-4 text-center">
              <p className="text-[14px] text-[#666666]">Орієнтовна ціна: від <span className="font-bold text-[#1A1A1A]">3 950 ₴*</span></p>
              <p className="text-[11px] text-[#999999] mt-1">* Ціна може уточнитися після перевірки даних ТЗ</p>
           </div>
        </div>

        <div className="premium-card w-full mt-auto mb-8 text-center">
          <h2 className="text-[18px] font-bold text-[#1A1A1A] mb-2">Перевірте номер авто</h2>
          <p className="text-[14px] text-[#666666] leading-relaxed mb-8">
            Ми автоматично підтягнемо всі дані про автомобіль для економії вашого часу.
          </p>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onNext}
            className="w-full bg-[#F5A623] hover:bg-[#E8941C] text-white py-4 rounded-xl text-base font-bold uppercase tracking-widest shadow-cta transition-all"
          >
            ПРОДОВЖИТИ
          </motion.button>
        </div>
      </div>
    </div>
  );
}
