import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, MapPin, Menu, X, Clock, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

interface NavbarProps {
  onOpenServiceModal?: (serviceId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', href: '#' },
    { name: 'Hizmetler', href: '#services' },
    { name: 'Neden Siner?', href: '#why-us' },
    { name: 'Hakkımızda', href: '#about' },
    { name: 'Hizmet Bölgesi', href: '#service-area' },
    { name: 'Konum', href: '#location' },
    { name: 'İletişim', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Top announcement bar */}
      <div className="bg-[#0B0F14]/95 border-b border-gray-800 text-xs py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-gray-300">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 live-pulse inline-block"></span>
              <span>7/24 Kesintisiz Nöbetçi Servis</span>
            </span>
            <span className="text-gray-600">|</span>
            <span className="flex items-center space-x-1 text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-orange-500" />
              <span>Sancaktepe / Sarıgazi, İstanbul</span>
            </span>
          </div>

          <div className="flex items-center space-x-6 text-xs">
            <a
              href={`tel:${BUSINESS_INFO.mainPhone}`}
              className="flex items-center space-x-1.5 text-gray-200 hover:text-orange-400 transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-orange-500" />
              <span>Sabit & Servis: <strong className="text-white">{BUSINESS_INFO.mainPhoneDisplay}</strong></span>
            </a>
            <span className="text-gray-700">•</span>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Acil / WhatsApp: <strong>{BUSINESS_INFO.emergencyPhoneDisplay}</strong></span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B0F14]/95 backdrop-blur-md shadow-xl border-b border-gray-800/80 py-3'
            : 'bg-[#0B0F14]/80 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-3 group">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 p-0.5 shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-shadow">
                <div className="w-full h-full bg-[#111827] rounded-[10px] flex items-center justify-center overflow-hidden">
                  <img src="/logo.svg" alt="Siner Oto Lastik" className="w-8 h-8 group-hover:scale-105 transition-transform" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black tracking-tight font-display text-white">
                  SİNER <span className="text-orange-500">OTO LASTİK</span>
                </span>
                <span className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold flex items-center space-x-1">
                  <span>SANCAKTEPE</span>
                  <span className="text-orange-500 font-bold">•</span>
                  <span className="text-emerald-400 font-medium">7/24 YOL YARDIM</span>
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-orange-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center space-x-2"
                title="WhatsApp ile Konum Gönder"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.mainPhone}`}
                className="btn-primary-orange px-4 py-2 rounded-lg text-xs font-bold flex items-center space-x-2 tracking-wide"
                title="Siner Oto Lastik Telefon"
              >
                <Phone className="w-4 h-4" />
                <span>Hemen Ara</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 lg:hidden">
              <a
                href={`tel:${BUSINESS_INFO.mainPhone}`}
                className="p-2 rounded-lg bg-orange-600 text-white font-bold text-xs flex items-center md:hidden"
                aria-label="Telefonla Ara"
              >
                <Phone className="w-4 h-4" />
              </a>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 hover:text-white focus:outline-none"
                aria-label="Menüyü Aç"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-orange-500" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-down Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0F14]/98 border-b border-gray-800 shadow-2xl backdrop-blur-xl px-4 pt-4 pb-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-gray-800/80">
            <div className="flex items-center space-x-2 text-xs text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 live-pulse"></span>
              <span>7/24 Kesintisiz Hizmet Verilmektedir</span>
            </div>
            <span className="text-xs text-gray-400">Sarıgazi / Sancaktepe</span>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-gray-200 hover:bg-gray-900 hover:text-orange-400 transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </a>
            ))}
          </div>

          <div className="pt-2 grid grid-cols-2 gap-2">
            <a
              href={`tel:${BUSINESS_INFO.mainPhone}`}
              className="btn-primary-orange py-3 px-3 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5"
            >
              <Phone className="w-4 h-4" />
              <span>Hemen Ara</span>
            </a>

            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp py-3 px-3 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="text-center pt-2">
            <p className="text-[11px] text-gray-400">
              Acil Yol Yardım & Sabit Telefon: <span className="text-white font-semibold">{BUSINESS_INFO.mainPhoneDisplay}</span>
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
