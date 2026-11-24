import { BusinessInfo, ServiceItem } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: 'Siner Oto Lastik',
  legalAddress: 'Sarıgazi Mahallesi, Necip Fazıl Kısakürek Caddesi, No:14/A, Sancaktepe, İstanbul, Türkiye',
  displayAddress: 'Sarıgazi Mah. Necip Fazıl Kısakürek Cad. No:14/A, Sancaktepe / İstanbul',
  district: 'Sancaktepe / Sarıgazi',
  city: 'İstanbul',
  country: 'Türkiye',
  postalCode: '34785',
  mainPhone: '+905326897300',
  mainPhoneDisplay: '0532 689 73 00',
  emergencyPhone: '+905078564283',
  emergencyPhoneDisplay: '0507 856 42 83',
  whatsappUrl: 'https://wa.me/905078564283?text=Merhaba,%20Siner%20Oto%20Lastik%20yol%20yard%C4%B1m%20hizmeti%20almak%20istiyorum.%20Konumum:',
  email: 'info@sinerotolastik.com',
  website: 'https://sinerotolastik.com/',
  workingHours: '7/24 Açık (Kesintisiz Hizmet)',
  workingDays: 'Pazartesi - Pazar (Haftanın 7 Günü)',
  coordinates: {
    lat: 40.9929,
    lng: 29.2344,
  },
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=40.9929,29.2344',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'lastik-degisimi',
    title: 'Lastik Değişimi',
    shortDesc: 'Binek, hafif ticari ve SUV araçlar için yerinde ve atölyemizde profesyonel lastik sökme, takma ve mevsimlik değişim.',
    fullDesc: 'Mevsim geçişlerinde yazlık ve kışlık lastik değişimlerinin yanı sıra, hasar görmüş lastiklerinizin güvenle sökülüp yenisiyle değiştirilmesi işlemleri deneyimli ustalarımız tarafından gerçekleştirilir. Doğru tork ve profesyonel ekipmanlarla jantınıza zarar vermeden montaj sağlanır.',
    iconName: 'Disc',
    image: '/images/tire-replacement.jpg',
    features: [
      'Yazlık ve kışlık mevsimlik lastik değişimi',
      'Yerinde mobil veya atölyede hızlı montaj',
      'Bijon tork kontrolü ve jant korumalı söküm',
      'Binek, SUV ve hafif ticari araç uyumluluğu'
    ],
    recommendedAction: 'call',
    category: 'tire',
  },
  {
    id: 'lastik-tamiri',
    title: 'Lastik Tamiri ve Yama',
    shortDesc: 'Çivi, vida ve yabancı cisim delinmelerinde güvenli fitil ve kalıcı mantar yama ile profesyonel lastik tamiri.',
    fullDesc: 'Lastiğinizin tabanında meydana gelen hava kaçakları ve delinmeler, lastik yapısına uygun standartlarda içten mantar yama veya sıcak fitil tekniğiyle tamir edilir. Sürüş güvenliğinizi tehlikeye atacak yanak hasarları incelenerek sürücüye en doğru teknik bilgilendirme yapılır.',
    iconName: 'Wrench',
    image: '/images/tire-repair.jpg',
    features: [
      'Delinme, çivi ve vida kaynaklı patlak tespiti',
      'İçten kalıcı mantar yama uygulaması',
      'Hızlı ve güvenli yerinde fitil tamiri',
      'Supap kontrolü ve hava sızdırmazlık testi'
    ],
    recommendedAction: 'whatsapp',
    category: 'tire',
  },
  {
    id: 'aku-takviye',
    title: 'Akü Takviyesi ve Değişimi',
    shortDesc: 'Çalışmayan, marş basmayan araçlar için yerinde akü takviyesi ve sıfır akü tedariği/montajı.',
    fullDesc: 'Akü voltajı düşen veya tamamen boşalan araçlar için özel korumalı takviye cihazları ile aracınızın beynine ve elektronik donanımlarına zarar vermeden takviye yapıyoruz. Şarj tutmayan tükenmiş aküler için sıfır akü temini ve yerinde montaj desteği sağlanır.',
    iconName: 'Zap',
    image: '/images/battery-jumpstart.jpg',
    features: [
      'Elektronik korumalı profesyonel takviye cihazı',
      'Araç başında alternatör ve şarj voltaj ölçümü',
      'Yerinde yeni akü montajı ve kutup başı temizliği',
      'Sancaktepe ve çevresinde anında hızlı servis'
    ],
    recommendedAction: 'call',
    category: 'roadside',
  },
  {
    id: 'acil-yol-yardim',
    title: '7/24 Acil Yol Yardım',
    shortDesc: 'Gece ve gündüz kesintisiz olarak Sancaktepe, Sarıgazi ve çevre güzergahlarda acil yol yardım desteği.',
    fullDesc: 'Beklenmedik bir anda yolda kaldığınızda günün 24 saati hazır bekleyen servis ekibimiz yardımınıza koşar. Patlak lastik, boşalan akü veya mekanik aksaklıklarda bulunduğunuz noktada müdahale ederek güvenliğinizi ön planda tutuyoruz.',
    iconName: 'ShieldAlert',
    image: '/images/roadside-assistance.jpg',
    features: [
      'Günün 24 saati, haftanın 7 günü kesintisiz nöbetçi ekip',
      'Sancaktepe merkezli hızlı yerinde varış',
      'Otoyol, cadde ve ara sokaklarda güvenli müdahale',
      'WhatsApp üzerinden anlık konum paylaşımıyla kolay ulaşım'
    ],
    recommendedAction: 'call',
    category: 'roadside',
  },
  {
    id: 'oto-cekici',
    title: 'Araç Çekme ve Kurtarma',
    shortDesc: 'Yürüyemeyecek durumdaki araçların hasarsız kayar kasa kurtarıcı araçlarla emniyetli taşınması.',
    fullDesc: 'Ciddi lastik, mekanik veya kaza arızaları sebebiyle hareket kabiliyetini yitiren araçlarınız, modern hidrolik kayar kasa çekicimiz ile güvenle yüklenir. İster servisimize ister talep ettiğiniz yetkili servise veya tamirhaneye güvenle taşınır.',
    iconName: 'Truck',
    image: '/images/vehicle-towing.jpg',
    features: [
      'Kayar kasa hidrolik araç kurtarma sistemi',
      'Alçak şaseli binek araçlara uygun yükleme açısı',
      'İstenilen adrese veya servise güvenli taşıma',
      '7/24 çağrı ve yönlendirme'
    ],
    recommendedAction: 'call',
    category: 'recovery',
  },
  {
    id: 'mobil-lastik',
    title: 'Mobil Lastikçi ve Yerinde Servis',
    shortDesc: 'Donanımlı seyyar lastik aracımızla evinizin, iş yerinizin veya yolun kenarına gelerek tamir hizmeti.',
    fullDesc: 'Lastiğiniz patladığında stepnenizi takmakla veya çekici aramakla vakit kaybetmeyin. Mobil jeneratör, kompresör ve sökme-takma makineleriyle donatılmış gezici aracımız konumunuza kadar gelir, lastik operasyonunu yerinde tamamlar.',
    iconName: 'Car',
    image: '/images/mobile-tire.jpg',
    features: [
      'Kompresörlü ve jeneratörlü tam donanımlı mobil servis',
      'Ev, ofis otoparkı veya emniyet şeridinde yerinde işlem',
      'Stepne montajı ve patlak lastik tamiri',
      'Zaman kazandıran konforlu çözüm'
    ],
    recommendedAction: 'whatsapp',
    category: 'tire',
  },
  {
    id: 'balans-montaj',
    title: 'Balans ve Lastik Montajı',
    shortDesc: 'Direksiyon titremelerini engelleyen hassas bilgisayarlı balans ayarı ve dengeli sürüş.',
    fullDesc: 'Yüksek hızlarda meydana gelen direksiyon ve gövde titreşimleri, lastik ömrünü kısaltır ve sürüş emniyetini bozar. Bilgisayarlı hassas balans makinelerimizle jant-lastik ağırlık dağılımı sıfırlanarak konforlu ve güvenli bir yolculuk sağlanır.',
    iconName: 'CircleDot',
    image: '/images/tire-balancing.jpg',
    features: [
      'Hassas bilgisayarlı dinamik balans ayarı',
      'Direksiyon titremelerinin ve erken aşınmanın önlenmesi',
      'Doğru hava basıncı ve supap kontrolleri',
      'Mevsimlik lastik takımı yenileme'
    ],
    recommendedAction: 'call',
    category: 'tire',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: '7/24 Kesintisiz Hizmet',
    description: 'Günün ve gecenin hangi saati olursa olsun, hafta sonları ve resmi tatiller dahil kesintisiz nöbetçi ekiplerimiz hizmetinizdedir.',
    icon: 'Clock',
  },
  {
    title: 'Hızlı Yol Yardımı',
    description: 'Sancaktepe ve ana bağlantı arterlerinde hazır bulunan mobil ekibimiz sayesinde çağrınıza vakit kaybetmeden yanıt verilir.',
    icon: 'Zap',
  },
  {
    title: 'Profesyonel Lastik Servisi',
    description: 'Modern sökme-takma, tamir ve balans makineleri ile araç jantlarına ve lastiklerine sıfır hasar prensibiyle müdahale edilir.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Güler Yüzlü ve Çözüm Odaklı',
    description: 'Yolda kalmanın yarattığı stresi çok iyi biliyoruz. Sizi güvenle yola devam ettirmek için samimi ve dürüst bir yaklaşımla yanınızdayız.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Yerel Sancaktepe Varlığı',
    description: 'Sarıgazi merkezli sabit servis noktamız ve bölgeyi çok iyi tanıyan tecrübeli ustalarımız ile her sokak ve caddeyi biliyoruz.',
    icon: 'MapPin',
  },
];

export const SERVICE_AREAS = [
  {
    name: 'Sancaktepe',
    type: 'Ana Merkez',
    detail: 'Sarıgazi, Samandıra, Yenidoğan, Meclis, Emek, İnönü, Atatürk, Abdurrahmangazi, Eyüp Sultan, Fatih, Hilal, Mevlana, Safa, Veysel Karani mahalleleri.',
    active: true,
  },
  {
    name: 'Sarıgazi',
    type: 'Atölye & Üs',
    detail: 'Necip Fazıl Kısakürek Caddesi merkezli yerleşik servisimiz ve çevresindeki ana caddeler.',
    active: true,
  },
  {
    name: 'Çekmeköy',
    type: 'Komşu Bölge',
    detail: 'Madenler, Taşdelen, Şile Otoyolu bağlantıları ve Alemdağ istikameti güzergahları.',
    active: true,
  },
  {
    name: 'Ümraniye',
    type: 'Bağlantı Aksı',
    detail: 'Dudullu, Şerifali, Tepeüstü, İmes Sanayi ve TEM Dudullu gişeleri çevre güzergahları.',
    active: true,
  },
  {
    name: 'Sultanbeyli',
    type: 'Komşu Bölge',
    detail: 'TEM Otoyolu Sultanbeyli çıkışları, Battalgazi, Hasanpaşa ve yan yol bağlantıları.',
    active: true,
  },
  {
    name: 'Ataşehir',
    type: 'Yakın Hat',
    detail: 'Ferhatpaşa, Kayışdağı ve TEM bağlantı koridorunda acil müdahale kapsamı.',
    active: true,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Gece veya sabaha karşı lastiğim patlarsa hizmet veriyor musunuz?',
    answer: 'Evet. Siner Oto Lastik 7 gün 24 saat kesintisiz olarak hizmet vermektedir. Gece saatlerinde sabit telefonumuz 0532 689 73 00 veya acil WhatsApp hattımız 0507 856 42 83 üzerinden arayabilirsiniz.',
  },
  {
    question: 'Bulunduğum yere mobil lastikçi nasıl çağırabilirim?',
    answer: 'Acil destek hattımız olan 0507 856 42 83 numarasına WhatsApp üzerinden konumunuzu ileterek veya 0532 689 73 00 numaralı ana telefonumuzdan arayarak mobil servis talep edebilirsiniz.',
  },
  {
    question: 'Akü takviyesinde araç elektroniğine zarar gelir mi?',
    answer: 'Hayır. Ekibimiz yüksek voltaj ve ters kutup korumalı profesyonel akü takviye cihazları kullanır. Aracınızın motor beyni, gösterge paneli ve hassas elektronik üniteleri korunur.',
  },
  {
    question: 'Lastik tamir edilemez durumdaysa ne yapılıyor?',
    answer: 'Lastiğiniz yanak yarılması veya büyük hasar sebebiyle tamir edilemeyecek durumdaysa, aracınıza uygun ebatta yedek lastik veya stepneniz takılır. Gerekli durumlarda sıfır/çıkma lastik tedariği sağlanır ya da çekici hizmetimizle en yakın servise nakledilir.',
  },
  {
    question: 'Hangi araç türlerine hizmet veriyorsunuz?',
    answer: 'Binek otomobiller, SUV ve 4x4 araçlar ile panelvan ve kamyonet sınıfı hafif ticari araçlara yerinde ve atölyemizde hizmet vermekteyiz.',
  },
  {
    question: 'Servis noktanız nerede, kendim gelebilir miyim?',
    answer: 'Evet, servis atölyemize doğrudan gelebilirsiniz. Adresimiz: Sarıgazi Mahallesi, Necip Fazıl Kısakürek Caddesi, No:14/A, Sancaktepe / İstanbul.',
  },
];
