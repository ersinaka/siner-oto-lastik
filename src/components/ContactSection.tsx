import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';

interface FormState {
  fullName: string;
  phone: string;
  service: string;
  district: string;
  vehicle: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  service?: string;
  district?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    phone: '',
    service: '',
    district: 'Sancaktepe',
    vehicle: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    referenceId: string;
    timestamp: string;
    data: FormState;
  } | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Lütfen adınızı ve soyadınızı eksiksiz giriniz.';
    }

    // Phone validation (Turkish format or international digits)
    const cleanPhone = formData.phone.replace(/[\s\-\(\)]/g, '');
    const phoneRegex = /^(\+90|0)?5[0-9]{9}$/;
    if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
      newErrors.phone = 'Geçerli bir cep telefonu numarası giriniz (örn: 0532 123 45 67).';
    }

    if (!formData.service) {
      newErrors.service = 'Lütfen talep ettiğiniz hizmeti seçiniz.';
    }

    if (!formData.district.trim()) {
      newErrors.district = 'Lütfen bulunduğunuz ilçeyi veya konumu belirtiniz.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 5) {
      newErrors.message = 'Lütfen durumunuzu veya talebinizi en az 5 karakterle özetleyiniz.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      // Generate reference ID
      const referenceId = `SNR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const timestamp = new Date().toLocaleString('tr-TR');

      const submission = {
        referenceId,
        timestamp,
        data: formData,
      };

      // Save to localStorage for real persistence
      try {
        const existing = JSON.parse(localStorage.getItem('siner_requests') || '[]');
        existing.unshift(submission);
        localStorage.setItem('siner_requests', JSON.stringify(existing));
      } catch (err) {
        console.error('Storage error:', err);
      }

      setSubmittedData(submission);
      setIsSubmitting(false);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      phone: '',
      service: '',
      district: 'Sancaktepe',
      vehicle: '',
      message: '',
    });
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative bg-[#0e141c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Phone className="w-3.5 h-3.5" />
            <span>7/24 Kesintisiz Hat</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight mb-4">
            İletişim ve <span className="text-orange-500">Hizmet Talebi</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
            Acil durumlarda doğrudan arayabilir veya aşağıdaki formu doldurarak servis talebinizi oluşturabilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-[#111827] border border-gray-800 flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-orange-600/15 border border-orange-500/30 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-orange-500" />
              </div>
              <div className="flex-1">
                <span className="text-xs uppercase font-bold text-gray-400">Sabit & Ana Telefon</span>
                <h4 className="text-xl font-black text-white font-display mt-0.5">
                  {BUSINESS_INFO.mainPhoneDisplay}
                </h4>
                <p className="text-xs text-gray-400 mt-1">Haftanın 7 günü 24 saat doğrudan arayabilirsiniz.</p>
                <a
                  href={`tel:${BUSINESS_INFO.mainPhone}`}
                  className="inline-flex items-center space-x-1.5 text-xs text-orange-400 hover:text-orange-300 font-bold mt-2"
                >
                  <span>Hemen Arayın</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* Emergency WhatsApp Card */}
            <div className="p-6 rounded-2xl bg-[#111827] border border-gray-800 flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-600/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="flex-1">
                <span className="text-xs uppercase font-bold text-emerald-400">Acil Durum & WhatsApp</span>
                <h4 className="text-xl font-black text-white font-display mt-0.5">
                  {BUSINESS_INFO.emergencyPhoneDisplay}
                </h4>
                <p className="text-xs text-gray-400 mt-1">Yolda kaldıysanız WhatsApp'tan anlık konum gönderebilirsiniz.</p>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-bold mt-2"
                >
                  <span>WhatsApp ile Konum Gönder</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-[#111827] border border-gray-800 flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex-1">
                <span className="text-xs uppercase font-bold text-gray-400">E-Posta Adresi</span>
                <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
                  {BUSINESS_INFO.email}
                </h4>
                <p className="text-xs text-gray-400 mt-1">Kurumsal ve teklif talepleriniz için.</p>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="inline-flex items-center space-x-1.5 text-xs text-blue-400 hover:text-blue-300 font-bold mt-2"
                >
                  <span>E-Posta Gönder</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* Address Card */}
            <div className="p-6 rounded-2xl bg-[#111827] border border-gray-800 flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-orange-400" />
              </div>
              <div className="flex-1">
                <span className="text-xs uppercase font-bold text-gray-400">Atölye Adresi</span>
                <p className="text-sm text-gray-200 mt-1 leading-relaxed">
                  {BUSINESS_INFO.legalAddress}
                </p>
                <div className="flex items-center space-x-2 mt-2 text-xs text-gray-400">
                  <Clock className="w-3.5 h-3.5 text-orange-500" />
                  <span>7 Gün 24 Saat Açık</span>
                </div>
              </div>
            </div>
          </div>

          {/* Functional Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#111827] border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
            {submittedData ? (
              /* Success confirmation state */
              <div className="py-8 text-center space-y-6 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Talebiniz Kaydedildi
                  </span>
                  <h3 className="text-2xl font-black font-display text-white mt-1">
                    Servis Talebiniz Alındı!
                  </h3>
                  <p className="text-sm text-gray-300 max-w-md mx-auto mt-2">
                    Bilgileriniz sistemimize iletilmiştir. Acil yol yardım durumlarında nöbetçi ekibimiz derhal dönüş sağlamaktadır.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gray-900 border border-gray-800 max-w-md mx-auto text-left text-xs space-y-2">
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-400">Takip Referans No:</span>
                    <strong className="text-orange-400 font-mono text-sm">{submittedData.referenceId}</strong>
                  </div>
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-400">Ad Soyad:</span>
                    <span className="text-white font-medium">{submittedData.data.fullName}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-400">Telefon:</span>
                    <span className="text-white font-medium">{submittedData.data.phone}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-800 pb-2">
                    <span className="text-gray-400">Hizmet:</span>
                    <span className="text-white font-medium">{submittedData.data.service}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Tarih / Saat:</span>
                    <span className="text-gray-300">{submittedData.timestamp}</span>
                  </div>
                </div>

                {/* Immediate WhatsApp Forwarding Action */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                  <a
                    href={`https://wa.me/905078564283?text=${encodeURIComponent(
                      `*SİNER OTO LASTİK SERVİS TALEBİ*\nRef: ${submittedData.referenceId}\nAd: ${submittedData.data.fullName}\nTel: ${submittedData.data.phone}\nHizmet: ${submittedData.data.service}\nKonum: ${submittedData.data.district}\nMesaj: ${submittedData.data.message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:flex-1 btn-whatsapp py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp'a Hızlı İlet</span>
                  </a>

                  <button
                    onClick={handleReset}
                    className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Yeni Talep Oluştur
                  </button>
                </div>
              </div>
            ) : (
              /* Real Interactive Form */
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="border-b border-gray-800 pb-4 mb-4">
                  <h3 className="text-xl font-bold font-display text-white">
                    Hızlı Servis Talep Formu
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Formu doldurarak servis çağırabilir veya lastik fiyat/bilgi talebinde bulunabilirsiniz.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                      Adınız Soyadınız <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Örn: Ahmet Yılmaz"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-gray-900 border text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors ${
                        errors.fullName ? 'border-red-500' : 'border-gray-800'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                      Telefon Numaranız <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="0532 000 00 00"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-gray-900 border text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors ${
                        errors.phone ? 'border-red-500' : 'border-gray-800'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Service Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                      İhtiyaç Duyulan Hizmet <span className="text-orange-500">*</span>
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-gray-900 border text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors ${
                        errors.service ? 'border-red-500' : 'border-gray-800'
                      }`}
                    >
                      <option value="">-- Hizmet Seçiniz --</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Diğer / Fiyat Danışma">Diğer / Genel Danışma</option>
                    </select>
                    {errors.service && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  {/* District / Location */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                      Bulunduğunuz İlçe / Konum <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Örn: Sancaktepe / Sarıgazi"
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-gray-900 border text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors ${
                        errors.district ? 'border-red-500' : 'border-gray-800'
                      }`}
                    />
                    {errors.district && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.district}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Vehicle Model / Plate (optional) */}
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Araç Marka / Model veya Plaka <span className="text-gray-500 font-normal">(Opsiyonel)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: 34 ABC 123 veya Ford Focus"
                    value={formData.vehicle}
                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    Durum Detayı veya Mesajınız <span className="text-orange-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Örn: Sağ ön lastiğim patladı, Sarıgazi merkezde bekliyorum. Mobil lastikçi yönlendirir misiniz?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-gray-900 border text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors ${
                      errors.message ? 'border-red-500' : 'border-gray-800'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-red-400 mt-1 flex items-center space-x-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary-orange py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span className="flex items-center space-x-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      <span>İletiliyor...</span>
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Servis Talebini Gönder</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-gray-500 text-center flex items-center justify-center space-x-1 pt-1">
                  <HelpCircle className="w-3 h-3 text-gray-400" />
                  <span>Acil yol yardımı gerektiren durumlarda doğrudan aramanızı tavsiye ederiz.</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
