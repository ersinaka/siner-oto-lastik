import React from 'react';
import { Clock, Zap, ShieldCheck, HeartHandshake, MapPin } from 'lucide-react';
import { WHY_CHOOSE_US, BUSINESS_INFO } from '../data/siteData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock': return <Clock className="w-6 h-6 text-orange-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-orange-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-orange-400" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-orange-400" />;
      case 'MapPin': return <MapPin className="w-6 h-6 text-orange-400" />;
      default: return <ShieldCheck className="w-6 h-6 text-orange-400" />;
    }
  };

  return (
    <section id="why-us" className="py-20 sm:py-28 relative bg-[#0e141c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Güven ve Tecrübe</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight">
              Neden <span className="text-orange-500">Siner Oto Lastik</span>?
            </h2>
            <p className="text-base sm:text-lg text-gray-400 mt-4 leading-relaxed">
              Sancaktepe ve Sarıgazi'de sürücülerin güvenle tercih ettiği yerel servis standardı. Yolda kaldığınızda profesyonel, dürüst ve pratik çözümler sunuyoruz.
            </p>
          </div>

          <div className="flex items-center space-x-4 shrink-0">
            <div className="p-4 rounded-xl bg-[#111827] border border-gray-800 text-right">
              <span className="block text-xs uppercase tracking-wider text-gray-400 font-semibold">Çalışma Saatleri</span>
              <span className="text-lg font-black text-white font-display">7 Gün 24 Saat Açık</span>
              <span className="text-xs text-emerald-400 block font-medium">Kesintisiz Nöbetçi Ekip</span>
            </div>
          </div>
        </div>

        {/* 5 Key Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={index}
              className={`p-8 rounded-2xl bg-[#111827] border border-gray-800/80 hover:border-orange-500/40 transition-all duration-300 relative group overflow-hidden ${
                index === 0 ? 'md:col-span-2 lg:col-span-1 bg-gradient-to-br from-[#111827] via-[#161f2e] to-[#111827]' : ''
              }`}
            >
              {/* Subtle top orange glow bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500/0 via-orange-500/50 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/25 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-500/20 transition-all">
                {getIcon(item.icon)}
              </div>

              <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-orange-400 transition-colors">
                {item.title}
              </h3>

              <p className="text-sm text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}

          {/* Quick Contact Card inside Grid */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-orange-600 to-orange-800 text-white flex flex-col justify-between shadow-xl shadow-orange-950/40">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-orange-200">Hemen Bağlanın</span>
              <h3 className="text-2xl font-black font-display mt-2 mb-3">
                Yol Yardıma mı İhtiyacınız Var?
              </h3>
              <p className="text-sm text-orange-100/90 leading-relaxed mb-6">
                Sancaktepe ve Sarıgazi genelinde mobil servis aracımızla yanınıza geliyoruz.
              </p>
            </div>

            <div className="space-y-2">
              <a
                href={`tel:${BUSINESS_INFO.mainPhone}`}
                className="w-full py-3 px-4 rounded-xl bg-white text-orange-700 font-bold text-sm flex items-center justify-center space-x-2 hover:bg-orange-50 transition-colors shadow-lg"
              >
                <span>{BUSINESS_INFO.mainPhoneDisplay}</span>
              </a>
              <p className="text-[11px] text-center text-orange-200">
                Resmi İletişim & Servis Çağrı Hattı
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
