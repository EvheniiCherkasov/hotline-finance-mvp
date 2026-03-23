import { useState, useMemo } from 'react';

import { ChevronDown, ChevronRight, Shield, Star, Gift } from 'lucide-react';

interface Offer {
  id: string;
  provider: string;
  logo: string;
  price: number;
  originalPrice: number;
  rating: number;
  tier: 'basic' | 'standard' | 'max';
  bonus: string;
  franchise: number;
  isPopular?: boolean;
  isBestPrice?: boolean;
}

const mockOffers: Offer[] = [
  { id: '1', provider: 'VUSO', logo: 'V', price: 4261, originalPrice: 4581, rating: 4.9, tier: 'standard', bonus: 'Кешбек 300 ₴', franchise: 0, isPopular: true },
  { id: '2', provider: 'TAS', logo: 'T', price: 3950, originalPrice: 3950, rating: 4.7, tier: 'basic', bonus: 'Бонуси на рахунок', franchise: 3200, isBestPrice: true },
  { id: '3', provider: 'Oranta', logo: 'O', price: 4840, originalPrice: 5100, rating: 4.5, tier: 'max', bonus: 'Кешбек 500 ₴', franchise: 0 },
  { id: '4', provider: 'ARX', logo: 'A', price: 5200, originalPrice: 5900, rating: 4.9, tier: 'max', bonus: 'Кешбек 400 ₴', franchise: 0 },
  { id: '5', provider: 'PZU', logo: 'P', price: 4350, originalPrice: 4350, rating: 4.8, tier: 'standard', bonus: 'Знижка на пальне', franchise: 1600 },
];

export default function CatalogScreen({ onNext, plate }: { onNext: () => void; plate: string }) {
  const [tierFilter, setTierFilter] = useState<'all' | 'basic' | 'standard' | 'max'>('basic');
  const [showAll, setShowAll] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredOffers = useMemo(() => {
    let result = [...mockOffers];
    if (tierFilter !== 'all') {
      result = result.filter(o => o.tier === tierFilter);
    }
    return result.sort((a, b) => a.price - b.price);
  }, [tierFilter]);

  const visibleOffers = showAll ? filteredOffers : filteredOffers.slice(0, 5);

  return (
    <div className="flex-1 flex flex-col bg-[#F9F5F0] min-h-screen">
      {/* Header Catalog */}
      <div className="bg-white border-b border-[#E0E0E0] p-4 pt-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
             <div className="px-2 py-0.5 border border-[#E0E0E0] rounded text-[10px] font-black uppercase text-[#1A1A1A] tracking-wider">{plate || 'KA8779IO'}</div>
             <span className="text-[10px] font-bold text-[#666666] uppercase tracking-widest">Skoda Rapid, 2013</span>
          </div>
          <h1 className="text-xl font-bold text-[#1A1A1A] font-display">Автоцивілка від 3 950 ₴</h1>
        </div>
        <div className="w-16 h-1 bg-[#D9D9D9] rounded-full overflow-hidden">
           <div className="h-full bg-[#1A1A1A] w-1/4 rounded-full" />
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Tiers / T-chips - Redesigned for Price Focus */}
        <div className="flex flex-col gap-3 mb-6">
           <div className="text-[11px] font-black text-[#999999] uppercase tracking-[0.2em]">Рівень захисту:</div>
           <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {(['all', 'basic', 'standard', 'max'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTierFilter(t)}
                className={`flex flex-col items-start px-5 py-3 rounded-2xl transition-all border-2 min-w-[110px] ${
                  tierFilter === t 
                  ? 'bg-white border-[#F5A623] shadow-lg shadow-orange-100' 
                  : 'bg-white border-[#F0F0F0] opacity-80'
                }`}
              >
                <span className={`text-[11px] font-black uppercase tracking-widest mb-0.5 ${tierFilter === t ? 'text-[#F5A623]' : 'text-[#999999]'}`}>
                  {t === 'all' ? 'Всі' : t}
                </span>
                <span className="text-[10px] font-bold text-[#333333] whitespace-nowrap">
                  {t === 'all' ? '20+ оферів' : 
                   t === 'basic' ? 'Найдешевші' : 
                   t === 'standard' ? 'Оптимально' : 'Max захист'}
                </span>
              </button>
            ))}
           </div>
        </div>

        {/* Offers List */}
        <div className="space-y-4 pb-20">
          {visibleOffers.map((offer) => (
            <div key={offer.id} className="premium-card !p-0 overflow-hidden relative border border-white">
              {offer.isBestPrice && (
                <div className="absolute top-0 left-0 bg-[#4CAF50] text-white px-3 py-1 rounded-br-lg text-[10px] font-bold uppercase tracking-wider z-10">
                  Найкраща ціна
                </div>
              )}
              {offer.tier === 'max' && (
                <div className="absolute top-0 right-0 bg-[#7B1FA2] text-white px-3 py-1 rounded-bl-lg text-[10px] font-bold uppercase tracking-wider z-10">
                  Max Protection
                </div>
              )}
              {offer.isPopular && (
                <div className="absolute top-0 right-0 bg-[#2196F3] text-white px-3 py-1 rounded-bl-lg text-[10px] font-bold uppercase tracking-wider z-10">
                  Топ продажів
                </div>
              )}

              <div className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#F5F5F5] flex items-center justify-center text-xl font-black text-[#666666]">
                      {offer.logo}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1A1A1A]">{offer.provider}</h3>
                      <div className="flex items-center gap-1.5">
                         <Star size={10} className="text-[#F5A623] fill-[#F5A623]" />
                         <span className="text-[12px] font-semibold text-[#1A1A1A]">{offer.rating}</span>
                         <span className="text-[10px] text-[#666666]">Рейтинг МТСБУ</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[12px] text-[#999999] line-through">{offer.originalPrice} ₴</div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold text-[#1A1A1A]">{offer.price}</span>
                      <span className="text-[12px] font-normal text-[#1A1A1A]">₴/рік</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 py-4 border-t border-[#F0F0F0]">
                  <div className="text-[11px] text-[#999999] font-bold uppercase tracking-widest mb-1">Від страхової</div>
                  <div className="flex items-center gap-2">
                    <Shield size={14} className="text-[#2E7D32]" />
                    <span className="text-xs text-[#333333]">Покриття: <span className="font-bold">160 000 / 1 000 000 ₴</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${offer.franchise === 0 ? 'bg-[#4CAF50] border-[#4CAF50]' : 'border-[#E0E0E0]'}`}>
                       {offer.franchise === 0 && <span className="text-white text-[8px]">✓</span>}
                    </div>
                    <span className="text-xs text-[#333333]">Франшиза: <span className="font-bold">{offer.franchise} ₴</span></span>
                  </div>
                  
                  <button 
                    onClick={() => setExpandedId(expandedId === offer.id ? null : offer.id)}
                    className="text-[11px] text-[#E8941C] font-bold flex items-center gap-1 mt-1"
                  >
                    Детальніше {expandedId === offer.id ? <ChevronDown size={14} className="rotate-180" /> : <ChevronRight size={14} />}
                  </button>
                </div>

                <div className="space-y-3 py-4 border-t border-[#F0F0F0] bg-[#F9F9F9] -mx-5 px-5">
                   <div className="text-[11px] text-[#999999] font-bold uppercase tracking-widest mb-1">Від Hotline.Finance</div>
                   <div className="flex items-center gap-2">
                      <Gift size={14} className="text-[#F5A623]" />
                      <span className="text-xs font-bold text-[#333333]">{offer.bonus}</span>
                   </div>
                </div>

                <button 
                  onClick={onNext}
                  className={`w-full mt-4 py-3.5 rounded-xl font-bold text-[14px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98] ${
                    offer.tier === 'max' ? 'bg-[#7B1FA2] text-white' :
                    offer.tier === 'standard' ? 'bg-[#4A4A8A] text-white' :
                    'bg-[#F5A623] text-white'
                  }`}
                >
                  Оформити
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredOffers.length > 5 && !showAll && (
          <button 
            onClick={() => setShowAll(true)}
            className="w-full py-4 bg-white border border-[#E0E0E0] rounded-xl text-[12px] font-bold text-[#333333] flex items-center justify-center gap-2 mt-4"
          >
            Показати всі пропозиції (ще {filteredOffers.length - 5})
          </button>
        )}
      </div>
    </div>
  );
}
