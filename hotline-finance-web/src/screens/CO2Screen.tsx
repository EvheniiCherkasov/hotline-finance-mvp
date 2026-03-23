import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, AlertCircle, Camera } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

export default function CO2Screen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [showTechnical, setShowTechnical] = useState(false);

  return (
    <div className="flex-1 flex flex-col bg-[#F9F5F0] min-h-screen">
      <CheckoutHeader onBack={onBack} step={2} />
      
      <div className="p-6 space-y-6 overflow-y-auto no-scrollbar pb-32">
        <div className="flex items-center justify-between mb-2">
           <h2 className="text-[18px] font-bold text-[#1A1A1A]">Дані автомобіля:</h2>
           <div className="px-3 py-1 bg-white border-2 border-[#1A1A1A] rounded-lg text-[12px] font-bold tracking-widest">KA8779IO</div>
        </div>

        {/* H-16: ID.GOV.UA and Camera OCR Suggestion */}
        <div className="space-y-3">
          <button 
            onClick={onNext}
            className="w-full bg-white border border-[#4A6CF7] text-[#4A6CF7] rounded-lg py-3 flex items-center justify-center gap-2 font-bold active:bg-blue-50 transition-colors"
          >
            <div className="w-6 h-6 bg-[#4A6CF7]/10 rounded flex items-center justify-center">
               <span className="text-[10px] font-black italic">ID</span>
            </div>
            Підтягнути дані з ID.GOV.UA
          </button>

          <button type="button" className="w-full bg-white border border-[#E0E0E0] text-[#333333] rounded-lg py-3 flex items-center justify-center gap-2 font-bold active:bg-slate-50 transition-colors">
            <Camera size={20} className="text-[#666666]" />
            Сфотографувати техпаспорт
          </button>
        </div>

        <div className="flex items-center gap-4 py-1">
           <div className="h-px flex-1 bg-[#E0E0E0]" />
           <span className="text-[11px] text-[#CCCCCC] font-bold uppercase">або вручну</span>
           <div className="h-px flex-1 bg-[#E0E0E0]" />
        </div>

        <div className="premium-card !p-0 overflow-hidden">
          <form className="p-5 space-y-4" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16 bg-slate-50 opacity-80 cursor-not-allowed">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Виробник</label>
                <div className="text-base font-normal text-[#1A1A1A]">Skoda</div>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999999]" />
              </div>
              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16 bg-slate-50 opacity-80 cursor-not-allowed">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Модель</label>
                <div className="text-base font-normal text-[#1A1A1A]">Rapid</div>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999999]" />
              </div>
            </div>

            <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
              <label className="absolute top-2 left-3 text-[12px] text-[#E8941C]">Рік випуску</label>
              <select className="w-full bg-transparent text-base font-normal outline-none appearance-none">
                <option>2013</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999999] pointer-events-none" />
            </div>

            <div className="relative border border-[#F5A623] rounded-lg p-3 pt-6 h-16 shadow-[0_0_0_4px_rgba(245,166,35,0.1)]">
              <label className="absolute top-2 left-3 text-[12px] text-[#E8941C]">Об'єм двигуна (см3)</label>
              <input defaultValue="1598" className="w-full bg-transparent text-base font-normal outline-none" />
              <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#E8E8E8] flex items-center justify-center text-[#333333]">?</button>
            </div>

            <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
              <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Номер кузова (VIN)</label>
              <input defaultValue="TMBAD2NH4EB100892" className="w-full bg-transparent text-base font-normal outline-none" />
              <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#E8E8E8] flex items-center justify-center text-[#333333]">?</button>
            </div>

            {/* H-12: Technical fields toggle */}
            <button 
              type="button"
              onClick={() => setShowTechnical(!showTechnical)}
              className="w-full flex items-center justify-center gap-2 py-2 text-[12px] font-bold text-[#E8941C] uppercase tracking-widest"
            >
              Технічні характеристики {showTechnical ? '▲' : '▼'}
            </button>

            {showTechnical && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="space-y-4 pt-2">
                 <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                    <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Кількість сидячих місць</label>
                    <input defaultValue="5" className="w-full bg-transparent text-base font-normal outline-none" />
                 </div>
                 <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                    <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Повна маса</label>
                    <input defaultValue="1615" className="w-full bg-transparent text-base font-normal outline-none" />
                 </div>
              </motion.div>
            )}

            <div className="flex items-start gap-3 py-2">
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-[#D9D9D9] text-[#F5A623] focus:ring-[#F5A623]" />
              <p className="text-[13px] text-[#333333] leading-snug">Не використовується для платних перевезень пасажирів чи вантажів</p>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#F5A623] hover:bg-[#E8941C] text-white py-4 rounded-xl text-base font-bold uppercase tracking-widest shadow-cta transition-all"
            >
              ПРОДОВЖИТИ
            </button>
          </form>
        </div>

        {/* H-06: Warning banner */}
        <div className="bg-[#FFF8E1] border-l-[3px] border-[#F5A623] p-4 rounded-r-lg flex gap-3">
           <AlertCircle className="w-5 h-5 text-[#F5A623] shrink-0" />
           <p className="text-[13px] text-[#333333] leading-relaxed italic">
             Ціна може уточнитися після остаточної перевірки документів ТЗ (об'єм двигуна / категорія).
           </p>
        </div>
      </div>
    </div>
  );
}
