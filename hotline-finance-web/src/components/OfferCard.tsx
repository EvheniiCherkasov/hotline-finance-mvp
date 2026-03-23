import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ShieldCheck, Zap, Info, Star } from 'lucide-react';

export interface Offer {
  id: string;
  provider: string;
  logo: string;
  price: number;
  originalPrice: number;
  rating: number;
  payoutSpeed: 'fast' | 'normal' | 'slow';
  tier: 'basic' | 'standard' | 'max';
  cashback: number;
  promoLabel?: string;
  franchise: number;
  isPopular?: boolean;
}

interface OfferCardProps {
  offer: Offer;
  onSelect: (offer: Offer) => void;
}

const tierConfig: Record<Offer['tier'], { label: string; color: string; border: string; badge?: string }> = {
  basic: { label: 'Basic', color: 'bg-slate-100 text-slate-600', border: 'border-slate-200' },
  standard: { label: 'Standard', color: 'bg-indigo-50 text-indigo-600', border: 'border-indigo-100', badge: 'Топ продажів' },
  max: { label: 'Max', color: 'bg-hot-pink/10 text-hot-pink', border: 'border-hot-pink/20', badge: 'Найкращий захист' },
};

const OfferCard: React.FC<OfferCardProps> = ({ offer, onSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = tierConfig[offer.tier];

  return (
    <motion.div 
      layout
      className={`relative bg-white rounded-3xl overflow-hidden border-2 transition-all ${isExpanded ? 'border-hot-orange/20 shadow-premium' : 'border-transparent shadow-diffused'}`}
    >
      {/* Popular Badge */}
      {config.badge && (
        <div className={`absolute top-0 right-6 px-3 py-1 rounded-b-xl text-[10px] font-black uppercase tracking-wider text-white ${offer.tier === 'max' ? 'bg-hot-pink' : 'bg-indigo-600'}`}>
          {config.badge}
        </div>
      )}

      <div className="flex flex-col">
        {/* Section 1: Insurance Company Details */}
        <div className="p-5 pb-4">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-2xl font-black text-slate-300">
                {offer.logo}
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-800">{offer.provider}</h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex items-center gap-1 px-1.5 py-0.5 bg-amber-50 rounded-lg text-amber-500 font-bold text-[10px]">
                    <Star className="w-3 h-3 fill-current" />
                    {offer.rating}
                  </div>
                  <div className="flex gap-0.5" title="МТСБУ Виплати">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <div className="w-2 h-2 rounded-full bg-emerald-500 opacity-60" />
                    <div className="w-2 h-2 rounded-full bg-emerald-500 opacity-30" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className={`inline-block px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest mb-1 ${config.color}`}>
                {config.label}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-tight">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-slate-300" />
              <span>Франшиза {offer.franchise} ₴</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-slate-200" />
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-slate-300" />
              <span>Пряме врегулювання</span>
            </div>
          </div>
        </div>

        {/* Visual Split Line */}
        <div className="px-5">
          <div className="h-px bg-slate-100 w-full" />
        </div>

        {/* Section 2: Hotline Finance Bonuses & Price */}
        <div className="p-5 pt-4 bg-slate-50/50">
          <div className="flex justify-between items-end">
            <div>
              {offer.cashback > 0 && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="px-2 py-1 bg-emerald-500 text-white text-[10px] font-black rounded-lg uppercase tracking-wider">
                    +{offer.cashback} ₴ КЕШБЕК
                  </div>
                </div>
              )}
              {offer.promoLabel && (
                <p className="text-[10px] font-bold text-hot-pink uppercase tracking-wide">
                  {offer.promoLabel}
                </p>
              )}
            </div>
            
            <div className="text-right">
              <div className="text-sm text-slate-400 line-through font-bold">{offer.originalPrice} ₴</div>
              <div className="text-3xl font-black text-slate-900 leading-none">
                {offer.price} <span className="text-lg">₴</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex gap-3">
            <button 
              onClick={() => onSelect(offer)}
              className="flex-1 gradient-bg py-3.5 rounded-2xl font-bold text-white active:scale-[0.98] transition-all"
            >
              Обрати
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(!isExpanded);
              }}
              className="w-14 flex items-center justify-center bg-white border border-slate-200 rounded-2xl text-slate-400 active:bg-slate-50"
            >
              <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
                <ChevronDown className="w-6 h-6" />
              </motion.div>
            </button>
          </div>
        </div>

        {/* Expandable Details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-white border-t border-slate-100"
            >
              <div className="p-5 space-y-4">
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Що входить у поліс</h4>
                  <ul className="space-y-3">
                    {[
                      'Виплата без довідок з поліції',
                      'Покриття пошкоджень майна до 160 000 ₴',
                      'Покриття шкоди життю до 320 000 ₴',
                      'Можливість оплати частинами'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm font-medium text-slate-600">
                        <CheckCircleIcon className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 bg-hot-orange/5 rounded-2xl border border-hot-orange/10 flex gap-3">
                  <Info className="w-5 h-5 text-hot-orange mt-0.5 shrink-0" />
                  <p className="text-xs font-medium text-hot-orange/80 leading-relaxed">
                    Цей поліс діє в межах всієї України та автоматично реєструється в базі МТСБУ та сервісах ID.GOV.UA.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const CheckCircleIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

export default OfferCard;
