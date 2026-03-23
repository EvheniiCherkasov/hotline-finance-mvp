import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

interface ClientDataScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export default function ClientDataScreen({ onNext, onBack }: ClientDataScreenProps) {
  const [docType, setDocType] = useState<'rights' | 'passport' | 'idcard'>('rights');

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen">
      <CheckoutHeader onBack={onBack} step={4} totalSteps={7} subtitle="Ідентифікація" />
      
      <div className="p-6 space-y-8 overflow-y-auto no-scrollbar pb-32">
        {/* Diia Integration - Primary Hypothesis */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="premium-card bg-slate-900 mb-8 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl" />
          <div className="relative p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-white/50 uppercase tracking-widest">Zero Data Entry</span>
                <h2 className="text-lg font-black text-white">Заповнити через Дію</h2>
              </div>
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                <Zap className="w-6 h-6 text-white fill-white" />
              </div>
            </div>
            <p className="text-sm text-white/60 mb-6 leading-relaxed">
              Ми автоматично отримаємо всі дані з вашого паспорта та РНОКПП (ІПН). Це надійно та забирає 10 секунд.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNext}
              className="w-full bg-white text-slate-900 rounded-2xl py-4 font-black flex items-center justify-center gap-2 shadow-xl shadow-black/50"
            >
              Відкрити Дію
            </motion.button>
          </div>
        </motion.div>

      <div className="flex items-center gap-4 mb-8">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Або введіть вручну</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="premium-card mb-8">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 px-1">Заповніть один із документів:</h3>
        
        {/* Document Tabs */}
        <div className="flex p-1 bg-slate-100 rounded-2xl mb-8">
          {(['rights', 'passport', 'idcard'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setDocType(type)}
              className={`flex-1 py-3 px-2 rounded-xl text-[11px] font-black transition-all ${
                docType === type 
                ? 'bg-slate-900 text-white shadow-lg' 
                : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {type === 'rights' ? 'ПРАВА' : type === 'passport' ? 'ПАСПОРТ' : 'ID-KAPТКА'}
            </button>
          ))}
        </div>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
          <div className="space-y-4 px-1">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Серія та номер</label>
              <input 
                required
                placeholder="--- ------"
                className="w-full bg-slate-50 border-transparent focus:border-hot-orange focus:bg-white focus:ring-4 focus:ring-hot-orange/10 rounded-2xl py-4 px-5 text-sm font-bold transition-all placeholder:text-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Дата видачі</label>
              <input 
                required
                placeholder="ДД.ММ.РРРР"
                className="w-full bg-slate-50 border-transparent focus:border-hot-orange focus:bg-white focus:ring-4 focus:ring-hot-orange/10 rounded-2xl py-4 px-5 text-sm font-bold transition-all placeholder:text-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Ким виданий</label>
              <textarea 
                required
                placeholder="Назва органу"
                rows={2}
                className="w-full bg-slate-50 border-transparent focus:border-hot-orange focus:bg-white focus:ring-4 focus:ring-hot-orange/10 rounded-2xl py-4 px-5 text-sm font-bold transition-all placeholder:text-slate-300 resize-none"
              />
            </div>
          </div>

          <div className="pt-4 px-1">
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full gradient-bg rounded-2xl py-5 text-lg font-black shadow-lg shadow-hot-pink/20"
              type="submit"
            >
              ПРОДОВЖИТИ
            </motion.button>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-center gap-2 pb-8">
        <Shield size={14} className="text-emerald-500" />
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ваші дані надійно захищені</span>
      </div>
      </div>
    </div>
  );
}
