import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, Clock, ArrowUp, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070A0E] border-t border-gray-800 text-gray-400 text-xs sm:text-sm pt-16 pb-24 sm:pb-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Brand & Introduction Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center p-1 shadow-lg shadow-orange-600/30">
                <img src="/logo.svg" alt="Siner Oto Lastik" className="w-8 h-8" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight font-display text-white">
                  SİNER <span className="text-orange-500">OTO LASTİK</span>
                </span>
                <span className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold">
                  SANCAKTEPE • 7/24 YOL YARDIM
                </span>
              </div>
            </div>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Siner Oto Lastik; Sancaktepe, Sarıgazi ve çevre ilçelerde 7 gün 24 saat acil lastik değişimi, yerinde lastik tamiri, akü takviyesi ve oto çekici hizmeti sağlamaktadır.
            </p>

            <div className="pt-2 flex items-center space-x-2 text-xs text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 live-pulse"></span>
              <span>7/24 Kesintisiz Hizmet Verilmektedir</span>
            </div>
          </div>

          {/* Services Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Hizmetlerimiz
            </h4>
            <ul className="space-y-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-orange-400 transition-colors flex items-center space-x-1.5 text-xs"
                  >
                    <ChevronRight className="w-3 h-3 text-orange-500" />
                    <span>{service.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Hızlı Erişim
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Hizmetler
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Neden Siner?
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#service-area" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Hizmet Bölgesi
                </a>
              </li>
              <li>
                <a href="#location" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Konum ve Harita
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-orange-400 transition-colors">
                  İletişim & Talep
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & NAP Column (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              İletişim Bilgileri
            </h4>

            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.legalAddress}</span>
              </div>

              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <a href={`tel:${BUSINESS_INFO.mainPhone}`} className="hover:text-white transition-colors">
                  Sabit Tel: <strong className="text-white">{BUSINESS_INFO.mainPhoneDisplay}</strong>
                </a>
              </div>

              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={BUSINESS_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  WhatsApp: <strong className="text-emerald-400">{BUSINESS_INFO.emergencyPhoneDisplay}</strong>
                </a>
              </div>

              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </div>

              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-orange-500 shrink-0" />
                <span>Çalışma: 7 Gün 24 Saat Açık</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            <p>© {new Date().getFullYear()} Siner Oto Lastik. Tüm hakları saklıdır.</p>
            <p className="text-[11px] text-gray-600 mt-0.5">
              Sarıgazi Mahallesi, Necip Fazıl Kısakürek Caddesi No:14/A, Sancaktepe, İstanbul
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-400 hover:text-white border border-gray-800 flex items-center space-x-2 transition-colors cursor-pointer"
            aria-label="Yukarı Çık"
          >
            <span>Yukarı Çık</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
