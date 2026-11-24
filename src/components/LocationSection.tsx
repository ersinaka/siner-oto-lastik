import React, { useState } from 'react';
import { MapPin, Navigation, Phone, MessageCircle, Copy, Check, Clock, Compass } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export const LocationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.legalAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="location" className="py-20 sm:py-28 relative bg-[#0B0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>Atölye & Yol Yardımı Noktamız</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight mb-4">
            Servis Noktası ve <span className="text-orange-500">Konum</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
            Sancaktepe Sarıgazi'deki servis atölyemize aracınızla gelebilir ya da yolda kaldıysanız ekibimizi bulunduğunuz yere çağırabilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Address Details & Fast Contact Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Primary Address Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#111827] border border-gray-800 shadow-xl space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-600/15 border border-orange-500/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-orange-400 font-bold">Resmi İşletme Adresi</span>
                    <h3 className="text-xl font-bold font-display text-white">Siner Oto Lastik</h3>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-base sm:text-lg text-white font-medium leading-relaxed">
                  {BUSINESS_INFO.legalAddress}
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  Kapı No: <strong>14/A</strong> (Sarıgazi Necip Fazıl Kısakürek Caddesi üzerinde)
                </p>
              </div>

              {/* Copy Address Button */}
              <button
                onClick={handleCopyAddress}
                className="w-full py-3 px-4 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-700/80 text-gray-200 text-xs sm:text-sm font-semibold flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Adres Panoya Kopyalandı!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-orange-400" />
                    <span>Adresi Kopyala</span>
                  </>
                )}
              </button>

              {/* Working Hours row */}
              <div className="pt-4 border-t border-gray-800 flex items-center justify-between text-xs sm:text-sm">
                <span className="flex items-center space-x-2 text-gray-300">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span>Çalışma Saatleri:</span>
                </span>
                <span className="text-emerald-400 font-bold">7/24 Açık (Kesintisiz)</span>
              </div>
            </div>

            {/* Direct Action Buttons Card */}
            <div className="p-6 rounded-2xl bg-[#111827] border border-gray-800 space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-gray-400 font-bold mb-3">
                İletişim ve Navigasyon
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Main Phone */}
                <a
                  href={`tel:${BUSINESS_INFO.mainPhone}`}
                  className="btn-primary-orange py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center space-x-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Sabit: {BUSINESS_INFO.mainPhoneDisplay}</span>
                </a>

                {/* WhatsApp */}
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp: {BUSINESS_INFO.emergencyPhoneDisplay}</span>
                </a>
              </div>

              {/* Get Directions Button */}
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-orange-600/10 hover:bg-orange-600/20 text-orange-400 border border-orange-500/30 hover:border-orange-500/60 font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Google Haritalar'da Yol Tarifi Başlat</span>
              </a>
            </div>
          </div>

          {/* Interactive Map (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-gray-800 bg-[#111827] shadow-2xl flex flex-col min-h-[420px] sm:min-h-[480px]">
            {/* Map Header Toolbar */}
            <div className="p-4 bg-gray-950 border-b border-gray-800 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
                <span className="font-semibold text-gray-200">Siner Oto Lastik Koordinat:</span>
                <span className="text-gray-400 font-mono">40.9929° N, 29.2344° E</span>
              </div>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 font-semibold flex items-center space-x-1"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Tam Ekran Aç</span>
              </a>
            </div>

            {/* Embed Frame */}
            <div className="relative flex-1 w-full h-full min-h-[360px]">
              <iframe
                title="Siner Oto Lastik Harita Konumu Sancaktepe Sarıgazi"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.621217357424!2d29.2318251!3d40.9929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cad05da2e7f8e3%3A0x6b7fa98894109400!2sSar%C4%B1gazi%2C%20Necip%20Faz%C4%B1l%20K%C4%B1sak%C3%BCrek%20Cd.%20No%3A14%2C%2034785%20Sancaktepe%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[25%] contrast-125"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
