import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Plus, Info } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

interface UpsellCard {
  id: string;
  title: string;
  description: string;
  price: number;
  provider: string;
  tag?: string;
}

export default function CO5Screen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [selected, setSelected] = useState<string[]>(['dgo']);

  const products: UpsellCard[] = [
    { id: 'dgo', title: 'Додаткове покриття на 500 000 ₴', description: 'Розширює відповідальність перед третіми особами', price: 660, provider: 'VUSO', tag: '+500К покриття' },
    { id: 'medical', title: 'Медичний поліс для водія', description: 'Виплата у разі травми або госпіталізації після ДТП', price: 250, provider: 'TAS Life', tag: 'Захист здоров\'я' },
    { id: 'minikasko', title: 'МініКАСКО «Захист авто»', description: 'Відшкодування збитків вашому авто у разі ДТП', price: 450, provider: 'VUSO', tag: 'Захист вашого авто' },
    { id: 'assistance', title: 'Hotline Auto Assistance', description: 'Евакуатор, підвіз пального, запуск двигуна 24/7', price: 320, provider: 'hotline.finance', tag: 'ТОП ціна! Вигода 35%' }
  ];

  const toggleProduct = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F9F5F0] min-h-screen">
      <CheckoutHeader onBack={onBack} step={5} />
      
      <div className="p-6 space-y-6 overflow-y-auto no-scrollbar pb-32">
        <h2 className="text-[18px] font-bold text-[#1A1A1A]">Рекомендуємо додати:</h2>

        <div className="space-y-4">
          {products.map((product) => (
            <div 
              key={product.id} 
              className={`premium-card relative transition-all border-2 ${
                selected.includes(product.id) ? 'border-[#4CAF50]' : 'border-transparent'
              }`}
            >
              {selected.includes(product.id) && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#4CAF50] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  Додано
                </div>
              )}
              {selected.includes(product.id) && (
                <button 
                  onClick={() => toggleProduct(product.id)}
                  className="absolute top-4 right-4 text-[#D32F2F] hover:bg-red-50 p-1 rounded transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              )}

              <div className="flex items-start gap-4 pr-8">
                <div className="w-12 h-12 rounded-lg bg-[#F5F5F5] flex items-center justify-center shrink-0">
                   <div className="text-[10px] font-black text-[#999999]">{product.provider}</div>
                </div>
                <div className="flex-1">
                  <div className="inline-block px-1.5 py-0.5 bg-[#4CAF50]/10 text-[#2E7D32] text-[9px] font-bold rounded mb-1 uppercase tracking-tight">
                    {product.tag}
                  </div>
                  <h3 className="text-sm font-bold text-[#1A1A1A] leading-tight mb-1">{product.title}</h3>
                  <p className="text-[12px] text-[#666666] leading-snug mb-3">{product.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#1A1A1A]">{product.price} ₴</span>
                    {!selected.includes(product.id) && (
                      <button 
                        onClick={() => toggleProduct(product.id)}
                        className="border border-[#E0E0E0] px-4 py-1.5 rounded-lg text-[12px] font-bold text-[#333333] flex items-center gap-1 hover:bg-[#F5F5F5]"
                      >
                        <Plus size={14} /> Додати
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#F9F5F0] via-[#F9F5F0] to-transparent">
           <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={onNext}
              className="w-full bg-[#F5A623] hover:bg-[#E8941C] text-white py-4 rounded-xl text-base font-bold uppercase tracking-widest shadow-cta transition-all"
            >
              ПРОДОВЖИТИ
            </motion.button>
        </div>
      </div>
    </div>
  );
}
