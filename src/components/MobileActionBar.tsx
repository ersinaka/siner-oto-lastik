import React from 'react';
import { Phone, MessageCircle, Navigation } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export const MobileActionBar: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0B0F14]/95 backdrop-blur-xl border-t border-gray-800 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl">
      <div className="grid grid-cols-3 gap-2">
        {/* CALL: Main Business Phone +90 532 689 73 00 */}
        <a
          href={`tel:${BUSINESS_INFO.mainPhone}`}
          className="btn-primary-orange py-2.5 px-1 rounded-xl flex flex-col items-center justify-center text-center shadow-lg active:scale-95 transition-transform"
          aria-label="Telefonla Hemen Ara"
        >
          <Phone className="w-5 h-5 mb-0.5 text-white" />
          <span className="text-[11px] font-extrabold tracking-wide uppercase leading-tight">
            Hemen Ara
          </span>
          <span className="text-[9px] text-orange-200 font-semibold opacity-90 leading-none">
            0532 689 73 00
          </span>
        </a>

        {/* WHATSAPP: Emergency & WhatsApp Contact +90 507 856 42 83 */}
        <a
          href={BUSINESS_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp py-2.5 px-1 rounded-xl flex flex-col items-center justify-center text-center shadow-lg active:scale-95 transition-transform"
          aria-label="WhatsApp ile Konum Gönder"
        >
          <MessageCircle className="w-5 h-5 mb-0.5 text-white" />
          <span className="text-[11px] font-extrabold tracking-wide uppercase leading-tight">
            WhatsApp
          </span>
          <span className="text-[9px] text-emerald-100 font-semibold opacity-90 leading-none">
            Konum Gönder
          </span>
        </a>

        {/* DIRECTIONS: Google Maps Route */}
        <a
          href={BUSINESS_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 py-2.5 px-1 rounded-xl flex flex-col items-center justify-center text-center active:scale-95 transition-transform"
          aria-label="Google Haritalar ile Yol Tarifi Al"
        >
          <Navigation className="w-5 h-5 mb-0.5 text-orange-400" />
          <span className="text-[11px] font-extrabold tracking-wide uppercase leading-tight text-white">
            Yol Tarifi
          </span>
          <span className="text-[9px] text-gray-300 font-semibold opacity-90 leading-none">
            Haritada Aç
          </span>
        </a>
      </div>
    </div>
  );
};
