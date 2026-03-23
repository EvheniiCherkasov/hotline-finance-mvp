import { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit2, Calendar, AlertCircle, ChevronDown } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

interface VerificationScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export default function VerificationScreen({ onNext, onBack }: VerificationScreenProps) {
  const [showCalendar, setShowCalendar] = useState(false);
  const [donationPercent, setDonationPercent] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'liqpay' | 'installments'>('liqpay');

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen">
      <CheckoutHeader onBack={onBack} step={5} subtitle="Умови та ціна поліса" />
      
      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        <div className="p-4 space-y-4">
          <h2 className="text-lg font-black text-slate-900 text-center py-2 leading-tight">
            Перевірте дані<br />та перейдіть до оплати:
          </h2>

          {/* Policy Term Section */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Термін дії поліса:</h3>
               <AlertCircle size={16} className="text-hot-orange" />
             </div>
             
             <button 
               onClick={() => setShowCalendar(!showCalendar)}
               className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100"
             >
                <div className="flex items-center gap-3">
                  <Calendar size={20} className="text-slate-400" />
                  <span className="font-black text-slate-900">21.03.2025 – 20.03.2026</span>
                </div>
                <ChevronDown size={18} className={`text-slate-400 transition-transform ${showCalendar ? 'rotate-180' : ''}`} />
             </button>

             {/* Existing Policy Warning */}
             <div className="mt-4 p-4 bg-orange-50 border border-orange-100 rounded-2xl">
                <p className="text-[10px] text-orange-900 leading-relaxed font-medium">
                  Зверніть увагу: на цей транспортний засіб вже є активний поліс автоцивілки...
                  <button className="text-hot-orange underline ml-1">Детальніше</button>
                </p>
             </div>
          </div>

          {/* Vehicle Info Edit */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 relative">
             <button className="absolute top-6 right-6 p-2 bg-slate-50 rounded-xl text-slate-400 border border-slate-100">
                <Edit2 size={16} />
             </button>
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Транспортний засіб:</h3>
             <div className="space-y-1">
                <p className="font-black text-slate-900">Легкове авто до 1600 см³</p>
                <p className="text-xs font-bold text-slate-500">181 Rapid, 2013</p>
                <p className="text-[10px] font-medium text-slate-400 leading-relaxed pt-1">
                   KA2779IO, TMBADDR0149021, 1598 см³, 5 місць, 1115 кг
                </p>
             </div>
          </div>

          {/* Owner Info Edit */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 relative">
             <button className="absolute top-6 right-6 p-2 bg-slate-50 rounded-xl text-slate-400 border border-slate-100">
                <Edit2 size={16} />
             </button>
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Власник:</h3>
             <div className="space-y-1">
                <p className="font-black text-slate-900">Черкасов Євгеній Сергійович</p>
                <p className="text-xs font-bold text-slate-500">test@email.com • +3809XXXXXXXX</p>
             </div>
          </div>

          {/* Charity / ZSU Block (Image 7 Style) */}
          <div className="bg-[#2D3321] rounded-3xl p-6 text-white shadow-xl shadow-[#2D3321]/20">
             <div className="flex items-start justify-between mb-6">
                <div>
                   <h3 className="text-sm font-black mb-1">Сума вашої знижки 320 ₴</h3>
                   <p className="text-[10px] text-white/60 font-medium">Повністю або вибірково суму, яку хочете передати на ЗСУ</p>
                </div>
                <div className="bg-white/10 px-3 py-2 rounded-xl border border-white/10">
                   <span className="font-black text-xs">0 ₴</span>
                </div>
             </div>
             
             <div className="grid grid-cols-4 gap-2">
                {[0, 25, 50, 100].map((p) => (
                  <button 
                    key={p}
                    onClick={() => setDonationPercent(p)}
                    className={`py-3 rounded-xl text-[10px] font-black border transition-all ${
                      donationPercent === p 
                      ? 'bg-hot-orange border-hot-orange text-white' 
                      : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10'
                    }`}
                  >
                    {p === 0 ? '0%' : p === 100 ? '100%' : `${p}%`}
                  </button>
                ))}
             </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex gap-3 px-2 py-4">
             <div className="w-5 h-5 rounded border-2 border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                <div className="w-3 h-3 bg-hot-orange rounded-sm" />
             </div>
             <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                Підтверджую обробку персональних даних, <button className="text-blue-500 underline">публічну оферту</button>, а також підтверджую ознайомлення з інформацією про страховий продукт...
             </p>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-4 px-2">
             <h3 className="text-xs font-black text-slate-900 uppercase">Виберіть спосіб оплати:</h3>
             
             <div className="space-y-3">
                <button 
                  onClick={() => setPaymentMethod('liqpay')}
                  className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${
                    paymentMethod === 'liqpay' ? 'border-hot-orange bg-hot-orange/5' : 'border-slate-100 bg-white'
                  }`}
                >
                   <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'liqpay' ? 'border-hot-orange' : 'border-slate-200'}`}>
                         {paymentMethod === 'liqpay' && <div className="w-2.5 h-2.5 bg-hot-orange rounded-full" />}
                      </div>
                      <img src="https://hotline.finance/img/payment/liqpay.png" alt="LiqPay" className="h-4" />
                   </div>
                </button>

                <button 
                  onClick={() => setPaymentMethod('installments')}
                  className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all opacity-50 ${
                    paymentMethod === 'installments' ? 'border-hot-orange bg-hot-orange/5' : 'border-slate-100 bg-white'
                  }`}
                >
                   <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'installments' ? 'border-hot-orange' : 'border-slate-200'}`}>
                         {paymentMethod === 'installments' && <div className="w-2.5 h-2.5 bg-hot-orange rounded-full" />}
                      </div>
                      <span className="text-sm font-bold text-slate-700">Оплата частинами</span>
                   </div>
                </button>
             </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 max-w-md mx-auto z-40">
        <motion.button 
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="w-full bg-hot-orange text-white rounded-2xl py-4 text-sm font-black uppercase tracking-widest shadow-xl shadow-hot-orange/20"
        >
          Оплатити карткою
        </motion.button>
      </div>
    </div>
  );
}
