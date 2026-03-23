import { ArrowLeft, CreditCard, Apple, Shield, HelpCircle, Calendar, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

interface PaymentScreenProps {
  onBack: () => void;
  onSuccess?: () => void;
}

export default function PaymentScreen({ onBack, onSuccess }: PaymentScreenProps) {
  const handlePayment = () => {
    if (onSuccess) onSuccess();
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen">
      {/* LiqPay Style Header */}
      <div className="bg-white border-b border-slate-100 p-4 flex items-center justify-between z-50">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-400">
          <ArrowLeft size={24} />
        </button>
        <div className="text-center">
          <h1 className="text-sm font-black text-slate-900 leading-none">Оформлення поліса</h1>
          <p className="text-[10px] font-bold text-hot-orange mt-1">Умови та ціна поліса</p>
        </div>
        <button className="bg-slate-800 text-white text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wider">
           Авторизація
        </button>
      </div>
      
      {/* Progress Bar */}
      <div className="bg-white px-4 pb-2">
         <div className="flex gap-1 h-1">
            {[1,2,3,4,5,6,7].map(i => (
              <div key={i} className={`flex-1 rounded-full ${i <= 6 ? 'bg-slate-900' : 'bg-slate-100'}`} />
            ))}
         </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        <h2 className="text-lg font-black text-slate-900 text-center py-2">
          Оплата поліса банківською карткою
        </h2>

        {/* LiqPay Order Card (Image 8 Style) */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
           <div className="flex items-center gap-2 mb-4">
              <span className="text-emerald-500 font-black italic text-lg tracking-tighter">LIQPAY</span>
              <div className="flex gap-0.5">
                 <div className="w-1.5 h-3 bg-emerald-500 rounded-full rotate-12" />
                 <div className="w-1.5 h-3 bg-emerald-300 rounded-full rotate-12" />
              </div>
           </div>
           <p className="text-[10px] text-slate-500 leading-relaxed font-semibold mb-4 border-b border-slate-50 pb-4">
              Оплата за замовлення на Hotline.Finance №ord260320b10529a13c367299 osg260320d1052c6d93f75af9
           </p>
           <div className="flex items-end justify-between">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">До оплати</span>
              <span className="text-xl font-black text-slate-900">4921.00 <span className="text-xs text-slate-400">UAH</span></span>
           </div>
        </div>

        {/* Fast Pay Buttons */}
        <div className="space-y-2">
           <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-black flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10">
              <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center text-[10px]">24</div>
              <span>Pay</span>
           </button>
           <button className="w-full bg-white border border-slate-200 py-4 rounded-xl font-black flex items-center justify-center gap-2">
              <Apple size={20} className="mb-0.5" />
              <span>Pay</span>
           </button>
        </div>

        <div className="flex items-center gap-4 py-2">
           <div className="h-px flex-1 bg-slate-200" />
           <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">або</span>
           <div className="h-px flex-1 bg-slate-200" />
        </div>

        {/* Card Form (Image 8 Style) */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
           <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block">Номер картки</label>
              <div className="relative">
                 <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                 <input 
                   placeholder="0000 0000 0000 0000"
                   className="w-full bg-slate-50 border-transparent focus:border-emerald-500 rounded-xl py-4 pl-12 pr-4 text-sm font-bold"
                 />
              </div>
           </div>

           <div className="flex gap-4">
              <div className="flex-1">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block">Термін дії</label>
                 <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      placeholder="MM / YY"
                      className="w-full bg-slate-50 border-transparent focus:border-emerald-500 rounded-xl py-4 pl-12 pr-4 text-sm font-bold"
                    />
                 </div>
              </div>
              <div className="flex-1">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block">CVV2 / CVC2</label>
                 <div className="relative">
                    <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="password"
                      placeholder="123"
                      className="w-full bg-slate-50 border-transparent focus:border-emerald-500 rounded-xl py-4 pl-12 pr-10 text-sm font-bold"
                    />
                    <HelpCircle className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400" size={16} />
                 </div>
              </div>
           </div>

           <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-1.5 block">Email для отримання квитанції</label>
              <div className="relative">
                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                 <input 
                   type="email"
                   placeholder="example@domain.com"
                   className="w-full bg-slate-50 border-transparent focus:border-emerald-500 rounded-xl py-4 pl-12 pr-4 text-sm font-bold"
                 />
              </div>
           </div>

           <p className="text-[9px] text-slate-400 font-medium leading-relaxed px-1">
              Натискаючи на кнопку «Оплатити», ви підтверджуєте що ознайомлені з переліком інформації про послугу та надаєте згоду з умовами <button className="text-emerald-500 underline">публічного договору</button>
           </p>

           <motion.button
             whileTap={{ scale: 0.98 }}
             onClick={handlePayment}
             className="w-full bg-gradient-to-r from-emerald-400 to-emerald-500 text-white rounded-xl py-4 font-black uppercase tracking-wider shadow-lg shadow-emerald-500/20"
           >
             Оплатити 4921.00 UAH
           </motion.button>
        </div>

        {/* QR Code Section */}
        <div className="bg-white rounded-2xl p-6 flex items-center gap-6 shadow-sm border border-slate-100">
           <div className="w-20 h-20 bg-slate-50 rounded-lg flex items-center justify-center p-2 border border-slate-100">
             {/* Simple QR Mock */}
             <div className="grid grid-cols-4 gap-0.5 w-full h-full opacity-30">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="bg-slate-900 rounded-xs" />
                ))}
             </div>
           </div>
           <div>
              <p className="text-sm font-black text-slate-900">QR-код для оплати</p>
              <p className="text-xs text-slate-400 mt-1 font-bold">Скануйте з Приват24</p>
           </div>
        </div>

        <button className="w-full py-4 text-emerald-500 font-bold text-sm">
           Скасувати оплату
        </button>

        {/* Footer Support */}
        <div className="pt-8 pb-12 space-y-4 px-2">
           <div className="flex items-center gap-2 text-emerald-500">
              <span className="text-lg">📞</span>
              <p className="text-xs font-black">3700 <span className="text-slate-400 font-bold">безкоштовно з мобільних</span></p>
           </div>
           <div className="flex gap-4 opacity-50 grayscale">
              <div className="w-10 h-6 bg-slate-200 rounded-sm" />
              <div className="w-10 h-6 bg-slate-200 rounded-sm" />
              <div className="w-10 h-6 bg-slate-200 rounded-sm" />
           </div>
        </div>
      </div>
    </div>
  );
}
