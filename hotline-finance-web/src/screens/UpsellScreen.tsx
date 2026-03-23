import { motion } from 'framer-motion';
import { Trash2, Mail } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

interface UpsellScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export default function UpsellScreen({ onNext, onBack }: UpsellScreenProps) {
  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen">
      <CheckoutHeader onBack={onBack} step={4} subtitle="Додаткові послуги" />
      
      <div className="p-4 space-y-4 overflow-y-auto no-scrollbar pb-32">
        <h2 className="text-lg font-black text-slate-900 text-center py-2">Рекомендуємо додати</h2>

        {/* Existing VUSO Card - Added State (Image 6 Style) */}
        <motion.div 
          className="bg-white rounded-3xl overflow-hidden border-2 border-emerald-500 relative shadow-sm"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="bg-emerald-500 text-white text-[10px] font-black py-1.5 text-center uppercase tracking-widest">
            Додано
          </div>
          <button className="absolute top-8 right-2 p-2 bg-black text-white rounded-full shadow-lg z-10">
            <Trash2 size={16} />
          </button>
          
          <div className="p-4">
             <div className="bg-[#5C9DED] rounded-2xl p-4 flex items-center justify-between relative overflow-hidden mb-4">
               <div className="z-10">
                  <div className="flex items-center gap-1 text-white/50 text-[10px] font-black uppercase">
                    <span>500K</span>
                    <span className="w-1 h-1 bg-white/30 rounded-full" />
                    <span className="text-white text-xs">1KK</span>
                    <span className="w-1 h-1 bg-white/30 rounded-full" />
                    <span>100K</span>
                  </div>
               </div>
               <div className="bg-white rounded-lg px-2 py-1 z-10">
                  <img src="https://hotline.finance/img/insurance-companies/vuso.png" alt="VUSO" className="h-4" />
               </div>
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-3xl -mr-16 -mt-16" />
             </div>
             
             <h3 className="text-sm font-bold text-slate-800 mb-1">Дод. покриття на 500 000 ₴</h3>
             <p className="text-sm font-black text-slate-900 uppercase">Ціна: <span className="text-hot-orange">660 ₴</span></p>
          </div>
        </motion.div>

        {/* TAS Life - Medical Insurance */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100">
           <div className="bg-emerald-400 rounded-2xl p-4 flex items-center justify-center mb-4 min-h-[60px]">
              <h3 className="text-white font-black text-lg">+ + +</h3>
           </div>
           <div className="flex justify-between items-start mb-2">
             <h3 className="text-sm font-black text-slate-900 pr-4">Медичний поліс для водія у разі ДТП</h3>
             <img src="https://hotline.finance/img/insurance-companies/tas-life.png" alt="TAS Life" className="h-4" />
           </div>
           <p className="text-[11px] text-slate-500 mb-4 leading-snug">
              Медична страховка водія для покриття лікування у разі ДТП з покриттям до 250 000 грн
           </p>
           <button className="w-full border-2 border-slate-100 rounded-xl py-2.5 text-xs font-black text-slate-600 hover:bg-slate-50 transition-all">
              Вибрати поліс
           </button>
        </div>

        {/* MiniKASKO */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 overflow-hidden relative">
           <div className="bg-[#9333EA] -mx-4 -mt-4 mb-4 px-4 py-1 text-center text-[10px] font-black text-white uppercase tracking-widest">
              Захист власного авто
           </div>
           <div className="bg-purple-100 rounded-2xl p-4 flex flex-col items-center justify-center mb-4 min-h-[80px]">
              <h3 className="text-purple-600 font-black text-xl italic uppercase tracking-tighter">Mini KASKO</h3>
           </div>
           <h3 className="text-sm font-black text-slate-900 mb-2">МініКАСКО</h3>
           <p className="text-[11px] text-slate-500 mb-4 leading-relaxed">
              За автоцивілкою страхова компанія оплатить ремонт авто постраждалого замість вас...
           </p>
           <button className="w-full border-2 border-slate-100 rounded-xl py-2.5 text-xs font-black text-slate-600 hover:bg-slate-50 transition-all">
              Додати поліс
           </button>
        </div>

        {/* Technical Assistance */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
           <div className="bg-red-600 px-4 py-1.5 text-center text-[10px] font-black text-white uppercase tracking-widest">
              ТОП ціна! Вигода до 35%
           </div>
           <div className="p-4 pb-1">
             <div className="bg-hot-orange/10 rounded-2xl p-4 flex items-center justify-between mb-4 relative overflow-hidden">
               <div className="z-10 text-white">
                  <p className="text-[8px] font-black bg-red-600 px-2 py-0.5 rounded-full inline-block">Знижка до -20% до 01.12</p>
               </div>
               <div className="bg-white rounded-lg p-2 z-10">
                  <h4 className="text-[8px] font-black text-slate-900 leading-none">hotline.finance</h4>
               </div>
               <div className="absolute inset-0 bg-hot-orange/20 mix-blend-overlay" />
             </div>
             <h3 className="text-sm font-black text-slate-900 mb-2">Технічна допомога водію на дорозі — Hotline Auto Assistance</h3>
             <p className="text-[11px] text-slate-500 mb-4 leading-relaxed">
                Ми організуємо та сплатимо евакуацію авто, виїзд спеціаліста для заміни колеса...
             </p>
             <button className="w-full border-2 border-slate-100 rounded-xl py-2.5 text-xs font-black text-slate-600 hover:bg-slate-50 transition-all mb-4">
                Вибрати тариф
             </button>
           </div>
        </div>
      </div>

      {/* Persistent CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-100 max-w-md mx-auto z-40">
        <motion.button 
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="w-full gradient-bg rounded-2xl py-4 text-sm font-black uppercase tracking-widest shadow-xl shadow-hot-orange/20"
        >
          Продовжити
        </motion.button>
      </div>

      {/* Floating Mail Button */}
      <button className="fixed bottom-24 right-4 p-4 bg-slate-800 text-white rounded-2xl shadow-xl z-50">
        <Mail size={24} />
      </button>
    </div>
  );
}
