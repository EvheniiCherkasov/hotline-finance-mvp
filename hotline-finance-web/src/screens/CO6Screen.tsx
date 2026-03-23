import { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit2, ShieldCheck, ChevronDown, Info, Lock as LockIcon } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

export default function CO6Screen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [promoExpanded, setPromoExpanded] = useState(false);
  const [zsuAmount, setZsuAmount] = useState(0);

  return (
    <div className="flex-1 flex flex-col bg-[#F9F5F0] min-h-screen">
      <CheckoutHeader onBack={onBack} step={6} />
      
      <div className="p-6 space-y-6 overflow-y-auto no-scrollbar pb-32">
        <h2 className="text-[18px] font-bold text-[#1A1A1A]">Перевірте дані та перейдіть до оплати:</h2>

        {/* Policy Term Summary */}
        <div className="premium-card !p-4 border-l-4 border-[#F5A623]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#999999] uppercase tracking-widest">Термін дії поліса:</span>
            <Info size={14} className="text-[#F5A623]" />
          </div>
          <div className="text-sm font-bold text-[#1A1A1A]">📅 21.03.2026 — 20.03.2027</div>
        </div>

        {/* Data Summaries */}
        <div className="space-y-3">
          <SectionSummary 
            title="ТРАНСПОРТНИЙ ЗАСІБ" 
            content="Skoda Rapid, 2013 • KA8779IO • TMBAD2NH4EB100892"
          />
          <SectionSummary 
            title="СТРАХУВАЛЬНИК" 
            content="Черкасов Євгеній • 26.06.1997 • 3560600112"
          />
        </div>

        {/* SD Optimization: "Additional Options" Accordion */}
        <div className="border-y border-[#E0E0E0] py-1">
           <button 
             onClick={() => setPromoExpanded(!promoExpanded)}
             className="w-full h-12 flex items-center justify-between text-sm font-bold text-[#666666]"
           >
             <span>Дотаткові опції (промокод, донат)</span>
             <ChevronDown size={18} className={`transition-transform ${promoExpanded ? 'rotate-180' : ''}`} />
           </button>
           
           {promoExpanded && (
             <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="pb-6 space-y-6 overflow-hidden">
                {/* ZSU Widget - now secondary */}
                <div className="bg-[#F5F5F5] rounded-xl p-4">
                   <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm">🇺🇦</span>
                      <span className="text-xs font-bold text-[#1A1A1A]">Допомога ЗСУ (дрони)</span>
                   </div>
                   <div className="flex items-center justify-between">
                      <div className="flex gap-1.5">
                        {[0, 25, 50].map(pct => (
                          <button 
                            key={pct}
                            onClick={() => setZsuAmount(pct * 3.2)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                              zsuAmount === pct * 3.2 ? 'bg-[#333] text-white' : 'bg-white text-[#666]'
                            }`}
                          >
                            {pct}%
                          </button>
                        ))}
                      </div>
                      <div className="text-right">
                         <div className="text-sm font-bold text-[#1A1A1A]">{zsuAmount.toFixed(0)} ₴</div>
                      </div>
                   </div>
                </div>

                {/* Promo Code */}
                <div className="flex gap-2">
                   <input placeholder="Промокод" className="flex-1 border border-[#E0E0E0] rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#F5A623]" />
                   <button className="bg-[#1A1A1A] text-white px-5 py-2 rounded-lg text-sm font-bold uppercase tracking-tight">ОК</button>
                </div>
             </motion.div>
           )}
        </div>

        {/* T-02: Trust Signal Near CTA - Primary Focus */}
        <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-[#F0F0F0]">
           <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-600">
              <ShieldCheck size={20} />
           </div>
           <div className="flex-1">
              <div className="text-[11px] font-bold text-[#1A1A1A] uppercase tracking-tight">Гарантія виплати 100%</div>
              <div className="text-[11px] text-[#666666]">Поліс реєструється в МТСБУ миттєво</div>
           </div>
        </div>

        {/* Final Action Area */}
        <div className="space-y-4 pt-4">
           {/* H-09: Agreement */}
           <div className="flex items-start gap-3 px-1">
             <input type="checkbox" defaultChecked className="w-5 h-5 mt-0.5 rounded border-[#D9D9D9] text-[#F5A623] focus:ring-[#F5A623]" />
             <div className="text-[12px] text-[#666666] leading-snug">
                Я погоджуюсь з умовами договору та передачею персональних даних
             </div>
           </div>

           <div className="bg-white p-6 rounded-[24px] shadow-premium space-y-4 border border-[#F0F0F0]">
              <div className="flex items-center justify-between px-2">
                 <span className="text-[14px] font-medium text-[#666666]">До оплати:</span>
                 <span className="text-2xl font-black text-[#1A1A1A]">4 261 ₴</span>
              </div>
              
              <button
                onClick={onNext}
                className="w-full bg-[#F5A623] hover:bg-[#E8941C] text-white py-4.5 rounded-2xl text-[16px] font-bold uppercase tracking-widest shadow-cta transition-all active:scale-[0.98]"
              >
                Оформити та сплатити
              </button>
              
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#999999] uppercase font-bold tracking-tight">
                 <LockIcon size={10} /> Безпечна оплата через LiqPay
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function SectionSummary({ title, content }: { title: string; content: string }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-[#E0E0E0] relative">
      <button className="absolute top-4 right-4 text-[#CCCCCC]">
        <Edit2 size={16} />
      </button>
      <div className="text-[10px] font-bold text-[#999999] uppercase tracking-widest mb-1">{title}</div>
      <div className="text-[13px] font-medium text-[#1A1A1A] leading-tight pr-6">{content}</div>
    </div>
  );
}
