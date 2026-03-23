// import { motion } from 'framer-motion';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import CheckoutHeader from '../components/CheckoutHeader';

export default function CO3bScreen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <div className="flex-1 flex flex-col bg-[#F9F5F0] min-h-screen">
      <CheckoutHeader onBack={onBack} step={3} />
      
      <div className="p-6 space-y-6 overflow-y-auto no-scrollbar pb-32">
        <h2 className="text-[18px] font-bold text-[#1A1A1A]">Контактні дані та адреса:</h2>

        <div className="premium-card !p-5">
           <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">E-Mail</label>
                <input required type="email" defaultValue="norman78795@gmail.com" className="w-full bg-transparent text-base font-normal outline-none" />
              </div>

              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Телефон</label>
                <input required type="tel" defaultValue="+380982794326" className="w-full bg-transparent text-base font-normal outline-none" />
              </div>

              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Місто (прописка)</label>
                <input required defaultValue="с. Вірівка, Покровський р-н, Донецька обл." className="w-full bg-transparent text-base font-normal outline-none pr-8" />
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999999]" />
                <button type="button" className="absolute right-9 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#E8E8E8] flex items-center justify-center text-[#333333]">?</button>
              </div>

              <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Вулиця</label>
                <input required defaultValue="Вишнева" className="w-full bg-transparent text-base font-normal outline-none" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                  <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Будинок</label>
                  <input required defaultValue="74" className="w-full bg-transparent text-base font-normal outline-none" />
                </div>
                {/* H-02: Apartment is optional */}
                <div className="relative border border-[#E0E0E0] rounded-lg p-3 pt-6 h-16">
                  <label className="absolute top-2 left-3 text-[12px] text-[#666666]">Квартира</label>
                  <input placeholder="— якщо немає" className="w-full bg-transparent text-base font-normal outline-none" />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#F5A623] hover:bg-[#E8941C] text-white py-4 rounded-xl text-base font-bold uppercase tracking-widest shadow-cta transition-all"
              >
                ПРОДОВЖИТИ
              </button>
           </form>
        </div>

        {/* T-01: Trust signal */}
        <div className="flex items-center justify-center gap-2 py-4">
           <ShieldCheck size={16} className="text-[#2E7D32]" />
           <span className="text-[12px] font-bold text-[#333333]">Дані захищені SSL-шифруванням</span>
        </div>
      </div>
    </div>
  );
}
