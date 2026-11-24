import React from 'react';
import { MapPin, CheckCircle, Phone, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 relative bg-[#0B0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Image & Location Highlight Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
              <img
                src="/images/about-workshop.jpg"
                alt="Siner Oto Lastik Servis Atölyesi"
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-transparent to-transparent" />
              
              {/* Badge overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-gray-950/85 backdrop-blur-md border border-gray-800">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-600/20 border border-orange-500/40 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-200 uppercase tracking-wider">Sabit Servis Merkezimiz</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{BUSINESS_INFO.displayAddress}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
              <span>Kurumsal Yaklaşım</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight mb-6">
              Siner Oto Lastik: <br />
              <span className="text-orange-500">Güvenli Sürüş İçin</span> Yanınızdayız
            </h2>

            <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
              <p>
                <strong>Siner Oto Lastik</strong>, İstanbul Anadolu Yakası'nın en hareketli ulaşım merkezlerinden biri olan Sancaktepe Sarıgazi'de yerleşik olarak hizmet veren bir oto lastik ve acil yol yardım kuruluşudur.
              </p>
              <p>
                Sürücülerin en zor anlarında –gecenin geç saatlerinde patlayan bir lastik, soğuk havada marş basmayan bir akü veya otoyolda hareket kabiliyetini yitiren bir araç durumunda– hızlı, güvenilir ve dürüst teknik çözümler sağlamak üzere kurulmuştur.
              </p>
              <p>
                Hem sabit atölyemizde profesyonel balans, lastik sökme-takma ve tamir işlemleri gerçekleştiriyor, hem de donanımlı mobil araçlarımızla sürücülerin ayağına yerinde servis ulaştırıyoruz.
              </p>
            </div>

            {/* Core Values checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-gray-800/80 my-8">
              <div className="flex items-center space-x-2.5 text-sm text-gray-200">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Modern sökme-takma ve balans ekipmanı</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm text-gray-200">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Gece gündüz 7/24 nöbetçi ekip</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm text-gray-200">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Jant ve lastik yapısına zarar vermeyen işlem</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm text-gray-200">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Şeffaf ve dürüst bilgilendirme</span>
              </div>
            </div>

            {/* Action link */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`tel:${BUSINESS_INFO.mainPhone}`}
                className="btn-primary-orange py-3 px-6 rounded-xl text-sm font-bold flex items-center space-x-2"
              >
                <Phone className="w-4 h-4" />
                <span>Bize Ulaşın: {BUSINESS_INFO.mainPhoneDisplay}</span>
              </a>

              <a
                href="#location"
                className="text-sm font-semibold text-gray-300 hover:text-orange-400 flex items-center space-x-1.5 transition-colors"
              >
                <span>Servis Konumunu Gör</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
