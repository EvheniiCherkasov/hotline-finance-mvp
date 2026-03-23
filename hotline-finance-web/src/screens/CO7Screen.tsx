import { motion } from 'framer-motion';
import { CreditCard, Calendar, Lock, Smartphone, ShieldCheck, Mail } from 'lucide-react';

export default function CO7Screen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <div className="flex-1 flex flex-col bg-white min-h-screen">
      {/* LiqPay Header Style */}
      <div className="p-4 border-b border-[#F0F0F0] flex items-center justify-between">
         <div className="text-xl font-black italic text-[#1A1A1A]">LIQPAY <span className="text-[#4CAF50] font-normal font-sans tracking-tight">≫</span></div>
         <button onClick={onBack} className="text-xs font-bold text-[#E8941C]">Скасувати</button>
      </div>
      
      <div className="p-6 space-y-6 overflow-y-auto no-scrollbar pb-32">
        <div className="flex justify-between items-baseline border-b border-[#F0F0F0] pb-4">
           <div>
              <div className="text-[11px] text-[#999999] font-bold uppercase tracking-widest">Оплата замовлення:</div>
              <div className="text-xs font-bold text-[#1a1a1a]">ord260320b10529a13c367299</div>
           </div>
           <div className="text-right">
              <div className="text-[11px] text-[#999999] font-bold uppercase tracking-widest">До оплати:</div>
              <div className="text-xl font-black text-[#1A1A1A]">4 261.00 UAH</div>
           </div>
        </div>

        {/* Express Payment */}
        <div className="space-y-3">
           <button className="w-full h-12 bg-[#1A1A1A] text-white rounded-lg flex items-center justify-center gap-2 font-bold text-sm">
              <Smartphone size={18} />
              24 Pay
           </button>
           <button className="w-full h-12 bg-[#1A1A1A] text-white rounded-lg flex items-center justify-center gap-2 font-bold text-sm">
              Google Pay
           </button>
        </div>

        <div className="flex items-center gap-4 py-2">
           <div className="h-px flex-1 bg-[#F0F0F0]" />
           <span className="text-[11px] text-[#CCCCCC] font-bold uppercase">або</span>
           <div className="h-px flex-1 bg-[#F0F0F0]" />
        </div>

        {/* Manual Card Form */}
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
           <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
              <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Номер картки</label>
              <div className="flex items-center gap-3">
                 <CreditCard size={20} className="text-[#CCCCCC]" />
                 <input placeholder="0000 0000 0000 0000" className="w-full bg-transparent text-base font-normal outline-none tracking-widest" />
              </div>
           </div>

           <div className="grid grid-cols-2 gap-3">
              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Термін дії</label>
                <div className="flex items-center gap-3">
                   <Calendar size={18} className="text-[#CCCCCC]" />
                   <input placeholder="MM / PP" className="w-full bg-transparent text-base font-normal outline-none" />
                </div>
              </div>
              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">CVV2 / CVC2</label>
                <div className="flex items-center gap-3">
                   <Lock size={18} className="text-[#CCCCCC]" />
                   <input type="password" placeholder="123" className="w-full bg-transparent text-base font-normal outline-none" />
                </div>
              </div>
           </div>

           {/* P-01: Prefilled Email */}
           <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
              <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Email для отримання квитанції</label>
              <div className="flex items-center gap-3">
                 <Mail size={18} className="text-[#CCCCCC]" />
                 <input readOnly defaultValue="norman78795@gmail.com" className="w-full bg-transparent text-base font-normal text-[#1A1A1A] outline-none" />
              </div>
           </div>

           <p className="text-[10px] text-[#999999] leading-snug px-2">
             Натискаючи на кнопку «Оплатити», ви підтверджуєте згоду з умовами <button className="text-[#4A6CF7]">публічного договору</button>
           </p>

           <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#4CAF50] hover:bg-[#43A047] text-white py-4 rounded-xl text-base font-bold uppercase tracking-widest shadow-lg shadow-green-100 transition-all font-mono"
            >
              ОПЛАТИТИ 4 261.00 UAH
            </motion.button>
        </form>

        {/* QR Block */}
        <div className="py-8 flex flex-col items-center gap-4 bg-[#F9F9F9] rounded-2xl border border-dashed border-[#E0E0E0]">
           <div className="w-32 h-32 bg-white p-2 shadow-sm border border-[#F0F0F0]">
              <div className="w-full h-full bg-slate-100 rounded flex items-center justify-center text-[10px] font-bold text-[#999999]">QR-CODE</div>
           </div>
           <div className="text-center">
              <div className="text-xs font-bold text-[#1A1A1A]">Скануйте з Приват24</div>
              <div className="text-[10px] text-[#999999]">для швидкої оплати за реквізитами</div>
           </div>
        </div>

        <div className="pt-8 pb-12 flex justify-center items-center gap-6 opacity-30 grayscale">
           <span className="text-[10px] font-black italic">VISA</span>
           <span className="text-[10px] font-black italic">MasterCard</span>
           <span className="text-[10px] font-black italic">PROSTIR</span>
        </div>
      </div>
    </div>
  );
}
