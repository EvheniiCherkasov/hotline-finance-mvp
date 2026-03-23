import { ArrowLeft, HelpCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface CheckoutHeaderProps {
  onBack: () => void;
  step: number;
  totalSteps?: number;
  title?: string;
  subtitle?: string;
}

const stepLabels = [
  'Номер авто',
  'Дані ТЗ',
  'Власник',
  'Адреса',
  'Документи',
  'Додатково',
  'Перевірка',
  'Оплата'
];

export default function CheckoutHeader({ 
  onBack, 
  step, 
  totalSteps = 8, 
  title, 
  subtitle 
}: CheckoutHeaderProps) {
  const progress = (step / totalSteps) * 100;
  const currentLabel = stepLabels[step - 1] || subtitle;

  return (
    <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="px-4 py-3 flex items-center justify-between min-h-[56px]">
        <div className="flex items-center gap-1">
          <button 
            onClick={onBack}
            className="p-2 -ml-2 text-[#1A1A1A] hover:opacity-70 transition-opacity"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex flex-col">
            <h1 className="text-base font-bold text-[#1A1A1A] leading-tight">Оформлення поліса</h1>
            <button className="text-[13px] font-normal text-[#E8941C] text-left">Умови та ціна поліса</button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-full border border-[#D9D9D9] flex items-center justify-center text-[#333333]">
            <HelpCircle size={18} />
          </button>
          <button className="px-4 py-1.5 bg-[#333333] text-white text-[12px] font-bold rounded-full uppercase tracking-tight">
            Авторизація
          </button>
        </div>
      </div>
      
      {/* Progress Bar with Subtitle */}
      <div className="px-4 pb-2">
        <div className="h-1 w-full bg-[#D9D9D9] rounded-full relative overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="absolute top-0 left-0 h-full bg-[#1A1A1A] rounded-full"
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <div className="mt-2 text-center">
           <span className="text-[12px] font-normal text-[#666666]">
             Крок {step} з {totalSteps} — {currentLabel}
           </span>
        </div>
      </div>
    </div>
  );
}
