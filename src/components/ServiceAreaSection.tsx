import React, { useState } from 'react';
import { MapPin, Navigation, CheckCircle, Car } from 'lucide-react';
import { SERVICE_AREAS, BUSINESS_INFO } from '../data/siteData';

export const ServiceAreaSection: React.FC = () => {
  const [activeArea, setActiveArea] = useState<number>(0);

  return (
    <section id="service-area" className="py-20 sm:py-28 relative bg-[#0e141c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Navigation className="w-3.5 h-3.5" />
            <span>Kapsama Alanı & Rotalar</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight mb-4">
            Hizmet Verdiğimiz <span className="text-orange-500">Bölgeler</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
            Sancaktepe ve Sarıgazi ana servis üssümüz olmak üzere, TEM Otoyolu ve Şile Otoyolu akslarındaki komşu ilçelere 7/24 mobil araçlarımızla intikal ediyoruz.
          </p>
        </div>

        {/* Region Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_AREAS.map((area, index) => {
            const isSelected = activeArea === index;
            return (
              <div
                key={area.name}
                onClick={() => setActiveArea(index)}
                className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#161f2e] border-orange-500/80 shadow-xl shadow-orange-950/30 -translate-y-1'
                    : 'bg-[#111827] border-gray-800 hover:border-gray-700 hover:bg-[#141c29]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isSelected ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-400'
                      }`}>
                        <MapPin className="w-4 h-4" />
                      </div>
                      <h3 className="text-xl font-bold font-display text-white">
                        {area.name}
                      </h3>
                    </div>

                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider ${
                      area.type.includes('Merkez') || area.type.includes('Atölye')
                        ? 'bg-orange-600/20 text-orange-400 border border-orange-500/30'
                        : 'bg-gray-800 text-gray-300'
                    }`}>
                      {area.type}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6">
                    {area.detail}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between text-xs">
                  <span className="flex items-center space-x-1.5 text-emerald-400 font-medium">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>7/24 Mobil Ekip Ulaşımı</span>
                  </span>

                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-400 hover:text-orange-300 font-semibold flex items-center space-x-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>Konum İlet</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highway & Access Callout banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-gray-900 via-[#111827] to-gray-900 border border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-orange-600/20 border border-orange-500/40 flex items-center justify-center shrink-0">
              <Car className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Otoyol ve Çevre Yolu Destek Hattı</h4>
              <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                Şile Otoyolu, TEM Dudullu-Sultanbeyli aksı veya Kuzey Marmara bağlantılarında güvenli alana yanaşarak bizi arayabilirsiniz.
              </p>
            </div>
          </div>

          <a
            href={`tel:${BUSINESS_INFO.mainPhone}`}
            className="btn-primary-orange py-3 px-6 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 shrink-0"
          >
            <span>Hemen Yol Yardım Çağır</span>
          </a>
        </div>
      </div>
    </section>
  );
};
