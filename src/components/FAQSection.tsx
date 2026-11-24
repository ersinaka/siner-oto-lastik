import React, { useState } from 'react';
import { HelpCircle, ChevronDown, PhoneCall } from 'lucide-react';
import { FAQ_ITEMS, BUSINESS_INFO } from '../data/siteData';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 sm:py-24 relative bg-[#0B0F14]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Merak Edilenler</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black font-display text-white tracking-tight mb-4">
            Sıkça Sorulan <span className="text-orange-500">Sorular</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
            Sancaktepe ve çevresinde lastik tamiri, yol yardımı ve acil servis süreçleriyle ilgili sık sorulan sorular.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl bg-[#111827] border border-gray-800/80 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full p-5 text-left flex items-center justify-between space-x-4 cursor-pointer hover:bg-gray-850/60"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-white font-display">
                    {item.question}
                  </span>
                  <div className={`w-8 h-8 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 bg-orange-600/20 text-orange-400 border-orange-500/30' : 'text-gray-400'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-gray-800/60">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="mt-10 p-6 rounded-2xl bg-gray-900/60 border border-gray-800 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-bold text-white">Başka bir sorunuz mu var?</h4>
            <p className="text-xs text-gray-400 mt-0.5">Müşteri temsilcimize doğrudan danışabilirsiniz.</p>
          </div>

          <a
            href={`tel:${BUSINESS_INFO.mainPhone}`}
            className="btn-primary-orange py-2.5 px-5 rounded-xl text-xs font-bold flex items-center space-x-2 shrink-0"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Bizi Arayın: {BUSINESS_INFO.mainPhoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
