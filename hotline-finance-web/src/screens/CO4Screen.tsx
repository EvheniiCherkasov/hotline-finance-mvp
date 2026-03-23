import { useState } from 'react';

import { Camera, ShieldCheck, HelpCircle, ArrowRight } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

export default function CO4Screen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'rights' | 'passport' | 'id'>('passport');

  return (
    <div className="flex-1 flex flex-col bg-[#F9F5F0] min-h-screen">
      <CheckoutHeader onBack={onBack} step={4} />
      
      <div className="p-6 space-y-6 overflow-y-auto no-scrollbar pb-32">
        <h2 className="text-[18px] font-bold text-[#1A1A1A]">Заповніть один із документів:</h2>

        <div className="flex items-center gap-2 mb-2">
           <span className="text-xl">🇺🇦</span>
           <span className="text-[12px] text-[#666666]">Поля заповнюються українською</span>
           <HelpCircle size={14} className="text-[#CCCCCC]" />
        </div>

        {/* Tab-bar */}
        <div className="flex w-full bg-white border border-[#E0E0E0] rounded-lg overflow-hidden h-11">
           {['rights', 'passport', 'id'].map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab as any)}
               className={`flex-1 text-[13px] font-bold transition-all ${
                 activeTab === tab ? 'bg-[#4A4A8A] text-white' : 'bg-transparent text-[#333333]'
               }`}
             >
               {tab === 'rights' ? 'Права' : tab === 'passport' ? 'Паспорт' : 'ID-картка'}
             </button>
           ))}
        </div>

        {/* H-16: ID.GOV.UA Integration for Documents */}
        <button 
          onClick={onNext}
          className="w-full bg-white border border-[#4A6CF7] text-[#4A6CF7] rounded-lg py-3 flex items-center justify-center gap-2 font-bold active:bg-blue-50 transition-colors"
        >
          <div className="w-6 h-6 bg-[#4A6CF7]/10 rounded flex items-center justify-center">
             <span className="text-[10px] font-black italic">ID</span>
          </div>
          Заповнити через ID.GOV.UA
        </button>

        <div className="flex items-center gap-4 py-1">
           <div className="h-px flex-1 bg-[#E0E0E0]" />
           <span className="text-[11px] text-[#CCCCCC] font-bold uppercase">або</span>
           <div className="h-px flex-1 bg-[#E0E0E0]" />
        </div>

        {/* M-02: Camera OCR */}
        <button className="w-full bg-white border border-[#E0E0E0] text-[#333333] rounded-lg py-3 flex items-center justify-center gap-2 font-bold active:bg-slate-50 transition-colors mt-2">
          <Camera size={20} className="text-[#666666]" />
          Сфотографувати документ
        </button>

        <div className="premium-card !p-5">
           <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Серія і номер</label>
                <input required placeholder="__ ______" className="w-full bg-transparent text-base font-normal outline-none" />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#E8E8E8] flex items-center justify-center text-[#333333]">?</button>
              </div>

              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Дата видачі</label>
                <input required type="text" placeholder="__.__.____" className="w-full bg-transparent text-base font-normal outline-none" />
              </div>

              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Ким виданий</label>
                <input required placeholder="Введіть відділення" className="w-full bg-transparent text-base font-normal outline-none" />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#F5A623] hover:bg-[#E8941C] text-white py-4 rounded-xl text-base font-bold uppercase tracking-widest shadow-cta transition-all"
              >
                ПРОДОВЖИТИ
              </button>
           </form>
        </div>

        {/* SD Optimization: Price Transparency Progress */}
        <div className="bg-[#E8F5E9] border-l-[3px] border-[#4CAF50] p-4 rounded-r-lg flex gap-3">
           <ShieldCheck className="w-5 h-5 text-[#4CAF50] shrink-0" />
           <div className="text-[13px] text-[#2E7D32] leading-relaxed">
             <p className="font-bold mb-1">Ціна верифікована</p>
             <p className="text-[12px] opacity-90">На основі даних вашого техпаспорта ми підтвердили об’єм двигуна 1.6 л. Це дозволило розрахувати фінальну вартість.</p>
           </div>
        </div>

        {/* H-05: Price change context (only if different) */}
        <div className="p-4 bg-white rounded-xl border border-[#F0F0F0] flex justify-between items-center">
           <span className="text-[12px] font-bold text-[#666666] uppercase tracking-tight">Попередня ціна</span>
           <span className="text-[14px] font-bold text-[#999999] line-through">3 581 ₴</span>
           <ArrowRight size={14} className="text-[#CCCCCC]" />
           <span className="text-[16px] font-black text-[#1A1A1A]">3 950 ₴</span>
        </div>

        {/* T-01: Trust signal */}
        <div className="flex items-center justify-center gap-2 py-4">
           <ShieldCheck size={16} className="text-[#2E7D32]" />
           <span className="text-[12px] font-bold text-[#333333]">Дані захищені SSL-шифруванням</span>
        </div>
      </div>
    </div>
  );
}
