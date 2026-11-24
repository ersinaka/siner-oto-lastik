import React from 'react';
import { Phone, MessageCircle, Navigation, ShieldCheck, Clock, MapPin, Wrench } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 sm:pt-28 pb-16 overflow-hidden">
      {/* Background image with cinematic dark gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Siner Oto Lastik Sancaktepe Yol Yardım"
          className="w-full h-full object-cover object-center scale-105 transform motion-safe:animate-[pulse_10s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/85 to-[#0B0F14]/70" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#0B0F14]/60 to-[#0B0F14]" />
        
        {/* Subtle orange ambient glow in background */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-orange-600/15 blur-[120px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-4 sm:pt-8">
        {/* Status badge */}
        <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-gray-900/90 border border-orange-500/30 backdrop-blur-md mb-6 shadow-lg shadow-black/40">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 live-pulse"></span>
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-gray-200 uppercase">
            7/24 Nöbetçi Lastikçi & Yol Yardım
          </span>
          <span className="text-gray-600 hidden sm:inline">•</span>
          <span className="text-xs text-orange-400 font-medium hidden sm:inline">
            Sancaktepe & Sarıgazi
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight font-display text-white max-w-5xl mx-auto leading-[1.1] mb-6">
          Yolda Kalmayın,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500">
            Siner Yanınızda!
          </span>
        </h1>

        {/* Supporting text */}
        <p className="text-base sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-normal leading-relaxed mb-10 text-balance">
          7/24 lastik, akü ve yol yardım hizmetleriyle Sancaktepe ve çevresinde yanınızdayız.
        </p>

        {/* Three Primary Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-2xl mx-auto mb-14">
          {/* Call Now */}
          <a
            href={`tel:${BUSINESS_INFO.mainPhone}`}
            className="w-full sm:w-auto btn-primary-orange py-4 px-8 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center space-x-3 group"
          >
            <div className="w-8 h-8 rounded-lg bg-black/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="text-[11px] uppercase tracking-wider text-orange-200 font-semibold leading-none">
                Hemen Arayın
              </div>
              <div className="leading-tight font-black">{BUSINESS_INFO.mainPhoneDisplay}</div>
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto btn-whatsapp py-4 px-8 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center space-x-3 group"
          >
            <div className="w-8 h-8 rounded-lg bg-black/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="text-[11px] uppercase tracking-wider text-emerald-100 font-semibold leading-none">
                Acil WhatsApp
              </div>
              <div className="leading-tight font-black">Konum Gönder</div>
            </div>
          </a>

          {/* Get Directions */}
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-gray-900/90 hover:bg-gray-800 text-white border border-gray-700/80 hover:border-gray-500 py-4 px-7 rounded-xl font-semibold text-base flex items-center justify-center space-x-2.5 transition-all shadow-lg"
          >
            <Navigation className="w-5 h-5 text-orange-400" />
            <span>Yol Tarifi Al</span>
          </a>
        </div>

        {/* Feature bar highlights */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto text-left">
          <div className="glass-panel p-4 rounded-xl border border-gray-800 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">7/24 Kesintisiz</h4>
              <p className="text-xs text-gray-400">Gece & gündüz hazır ekip</p>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-gray-800 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Wrench className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Yerinde Müdahale</h4>
              <p className="text-xs text-gray-400">Mobil lastik & akü servisi</p>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-gray-800 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Sarıgazi / Sancaktepe</h4>
              <p className="text-xs text-gray-400">Merkezi yerleşik servis</p>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-gray-800 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Güvenli ve Profesyonel</h4>
              <p className="text-xs text-gray-400">Janta zarar vermeyen söküm</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
