import { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Info, CheckCircle2 } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

interface FormScreenProps {
  onNext: () => void;
  onBack: () => void;
  plate?: string;
}

export default function FormScreen({ onNext, onBack, plate = 'KA 2024 AB' }: FormScreenProps) {
  const [vehicleType, setVehicleType] = useState('car');
  const [engineVolume, setEngineVolume] = useState('1601-2000');
  const [city, setCity] = useState('Kyiv');

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen">
      <CheckoutHeader onBack={onBack} step={3} totalSteps={7} subtitle="Параметри авто" />
      
      <div className="p-6 space-y-8 overflow-y-auto no-scrollbar pb-32">
        {/* Visual Plate Display - Image 3 Style */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-[3px] border-slate-900 rounded-2xl p-1 mb-10 shadow-xl shadow-slate-200 relative overflow-hidden"
        >
          <div className="flex items-center">
            <div className="w-10 bg-[#0057B7] self-stretch flex flex-col items-center justify-center py-2 gap-1">
              <div className="w-6 h-4 bg-[#FFD700] rounded-sm opacity-80" />
              <span className="text-[10px] font-black text-white/90">UA</span>
            </div>
            <div className="flex-1 py-4 px-6 flex items-center justify-center">
               <span className="text-4xl font-black tracking-[0.2em] text-slate-900 tabular-nums">
                 {plate.toUpperCase()}
               </span>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <Car size={48} className="text-slate-900" />
          </div>
        </motion.div>

      <div className="premium-card mb-8">
        <div className="flex items-center gap-2 mb-6 px-1">
          <Info size={16} className="text-hot-orange" />
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Перевірте дані (автозаповнено)</h3>
        </div>

        <form className="space-y-6 px-1" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Тип транспортного засобу</label>
              <div className="relative group">
                <select 
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="w-full bg-slate-50 border-transparent focus:border-hot-orange focus:bg-white focus:ring-4 focus:ring-hot-orange/10 rounded-2xl py-4 px-5 text-sm font-bold appearance-none transition-all cursor-pointer"
                >
                  <option value="car">Легковий автомобіль</option>
                  <option value="motorcycle">Мотоцикл</option>
                  <option value="truck">Вантажний автомобіль</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-hot-orange transition-colors">
                  <Car size={18} />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Об'єм двигуна (куб. см)</label>
              <select 
                value={engineVolume}
                onChange={(e) => setEngineVolume(e.target.value)}
                className="w-full bg-slate-50 border-transparent focus:border-hot-orange focus:bg-white focus:ring-4 focus:ring-hot-orange/10 rounded-2xl py-4 px-5 text-sm font-bold appearance-none transition-all cursor-pointer"
              >
                <option value="0-1600">До 1600 см³</option>
                <option value="1601-2000">1601 - 2000 см³</option>
                <option value="2001-3000">2001 - 3000 см³</option>
                <option value="over-3000">Понад 3000 см³</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Місто реєстрації власника</label>
              <input 
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-slate-50 border-transparent focus:border-hot-orange focus:bg-white focus:ring-4 focus:ring-hot-orange/10 rounded-2xl py-4 px-5 text-sm font-bold transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/50 mt-4">
            <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
            <p className="text-[11px] font-bold text-emerald-700 leading-snug">
              Ми автоматично підтягнули дані вашого авто за номером {plate}
            </p>
          </div>

          <div className="pt-6">
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full gradient-bg rounded-2xl py-5 text-lg font-black shadow-lg shadow-hot-pink/20 uppercase tracking-tight"
              type="submit"
            >
              Підтвердити дані
            </motion.button>
          </div>
        </form>
      </div>

      <div className="flex justify-center pb-8">
        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest text-center max-w-[200px] leading-relaxed">
          Дані базуються на офіційних реєстрах МВС України
        </span>
      </div>
      </div>
    </div>
  );
}
