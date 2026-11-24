import React from 'react';
import { AlertTriangle, Phone, MessageCircle, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export const EmergencyBanner: React.FC = () => {
  return (
    <div className="relative z-20 -mt-6 sm:-mt-8 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="relative rounded-2xl bg-gradient-to-r from-orange-950/90 via-[#161f2e] to-orange-950/90 border-2 border-orange-500/40 p-5 sm:p-7 shadow-2xl backdrop-blur-xl overflow-hidden">
        {/* Amber accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 via-amber-400 to-orange-600" />
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-start sm:items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-orange-600/20 border border-orange-500/40 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 text-orange-500 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Acil Durum Müdahale Hattı</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                Yolda Mı Kaldınız? 7/24 Anında Destek
              </h3>
              <p className="text-sm text-gray-300 mt-0.5">
                Patlak lastik, boş akü veya çekici ihtiyacında hemen arayın veya WhatsApp'tan konum atın.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full lg:w-auto">
            <a
              href={`tel:${BUSINESS_INFO.mainPhone}`}
              className="flex-1 sm:flex-initial btn-primary-orange py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center space-x-2"
            >
              <Phone className="w-5 h-5" />
              <span>Hemen Ara: {BUSINESS_INFO.mainPhoneDisplay}</span>
            </a>

            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial btn-whatsapp py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Konum</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
