import React from 'react';
import { X, Phone, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { ServiceItem } from '../types';
import { BUSINESS_INFO } from '../data/siteData';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#111827] border border-gray-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-48 sm:h-56 w-full shrink-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/60 to-transparent" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center border border-gray-700 transition-colors"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Service Badge & Title */}
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block px-3 py-1 rounded-md bg-orange-600/90 text-white text-xs font-bold uppercase tracking-wider mb-2">
              Siner Oto Lastik Hizmeti
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-gray-300">
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-orange-400 mb-2">
              Hizmet Hakkında
            </h4>
            <p className="text-sm sm:text-base leading-relaxed text-gray-200">
              {service.fullDesc}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-orange-400 mb-3">
              Hizmet Kapsamı ve Avantajlar
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-gray-900/80 border border-gray-800 text-xs sm:text-sm text-gray-400 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
            <p>
              Sancaktepe, Sarıgazi ve çevre güzergahlarda yerinde veya servisimizde hizmet verilmektedir. Hızlı destek için doğrudan arayabilir veya WhatsApp üzerinden konum iletebilirsiniz.
            </p>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-4 sm:p-6 bg-[#0B0F14] border-t border-gray-800 flex flex-col sm:flex-row items-center gap-3">
          <a
            href={`tel:${BUSINESS_INFO.mainPhone}`}
            className="w-full sm:flex-1 btn-primary-orange py-3.5 px-4 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center space-x-2"
          >
            <Phone className="w-4 h-4" />
            <span>Hemen Ara: {BUSINESS_INFO.mainPhoneDisplay}</span>
          </a>

          <a
            href={`https://wa.me/905078564283?text=Merhaba,%20${encodeURIComponent(service.title)}%20hakk%C4%B1nda%20bilgi%20ve%20hizmet%20almak%20istiyorum.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 btn-whatsapp py-3.5 px-4 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center space-x-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp ile Sor</span>
          </a>
        </div>
      </div>
    </div>
  );
};
