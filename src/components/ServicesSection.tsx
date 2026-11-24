import React, { useState } from 'react';
import { 
  Disc, 
  Wrench, 
  Zap, 
  ShieldAlert, 
  Truck, 
  Car, 
  CircleDot, 
  Phone, 
  MessageCircle, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data/siteData';
import { ServiceItem } from '../types';
import { ServiceModal } from './ServiceModal';

export const ServicesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Disc': return <Disc className="w-5 h-5 text-orange-400" />;
      case 'Wrench': return <Wrench className="w-5 h-5 text-orange-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-orange-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-orange-400" />;
      case 'Truck': return <Truck className="w-5 h-5 text-orange-400" />;
      case 'Car': return <Car className="w-5 h-5 text-orange-400" />;
      case 'CircleDot': return <CircleDot className="w-5 h-5 text-orange-400" />;
      default: return <Wrench className="w-5 h-5 text-orange-400" />;
    }
  };

  const categories = [
    { id: 'all', label: 'Tüm Hizmetler (7)' },
    { id: 'tire', label: 'Lastik Hizmetleri (4)' },
    { id: 'roadside', label: 'Yol Yardım & Akü (2)' },
    { id: 'recovery', label: 'Araç Çekici (1)' },
  ];

  const filteredServices = selectedCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="py-20 sm:py-28 relative bg-[#0B0F14]">
      {/* Decorative background grid line */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Wrench className="w-3.5 h-3.5" />
            <span>Kapsamlı Otomotiv Çözümleri</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight mb-4">
            Profesyonel Oto Lastik ve <span className="text-orange-500">Yol Yardım</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
            Sancaktepe ve çevresinde yolda kaldığınız her an veya periyodik lastik bakımınız için tam donanımlı ekipmanlarımızla yanınızdayız.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30'
                    : 'bg-gray-900/80 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid (All 7 services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group rounded-2xl bg-[#111827] border border-gray-800 hover:border-orange-500/50 transition-all duration-300 flex flex-col overflow-hidden shadow-xl hover:shadow-orange-950/20 hover:-translate-y-1"
            >
              {/* Image Container with tag */}
              <div className="relative h-52 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/30 to-transparent" />
                
                {/* Category & Icon Badge */}
                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-xl bg-gray-950/80 backdrop-blur-md border border-gray-700/80 flex items-center justify-center shadow-md">
                    {getServiceIcon(service.iconName)}
                  </div>
                </div>

                <div className="absolute top-4 right-4">
                  <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[11px] font-bold text-gray-300 border border-gray-700/60 uppercase tracking-wider">
                    7/24 Aktif
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-display text-white mb-2.5 group-hover:text-orange-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  {/* Bullet features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-gray-800/80 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${BUSINESS_INFO.mainPhone}`}
                      className="btn-primary-orange py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5"
                      title="Telefonla Ara"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Hemen Ara</span>
                    </a>

                    <a
                      href={`https://wa.me/905078564283?text=Merhaba,%20${encodeURIComponent(service.title)}%20i%C3%A7in%20bilgi%20almak%20istiyorum.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5"
                      title="WhatsApp ile Yaz"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>

                  <button
                    onClick={() => setActiveModalService(service)}
                    className="w-full py-2 px-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white text-xs font-semibold flex items-center justify-center space-x-1 border border-gray-800 transition-colors cursor-pointer"
                  >
                    <span>Hizmet Detaylarını İncele</span>
                    <ArrowRight className="w-3 h-3 text-orange-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Modal */}
      <ServiceModal
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
      />
    </section>
  );
};
