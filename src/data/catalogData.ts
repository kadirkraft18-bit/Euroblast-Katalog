export type CategoryId =
  | 'all'
  | 'kumlama-makineleri'
  | 'kumlama-holleri'
  | 'seyyar-ekipmanlar'
  | 'nozullar-hortumlar'
  | 'koruyucu-donanim'
  | 'kabin-ekipmanlari'
  | 'asindiricilar'
  | 'endustriyel-sistemler'
  | 'boya-ekipmanlari'
  | 'olcum-cihazlari';

export interface CatalogCategory {
  id: CategoryId;
  label: string;
  shortLabel: string;
  pdfRange: string;
  description: string;
}

export interface ProductVariantRow {
  code: string;
  model: string;
  detail: string;
}

export interface CatalogProduct {
  id: string;
  name: string;
  brand: string;
  code: string;
  categoryId: Exclude<CategoryId, 'all'>;
  pdfPage: number;
  image: string;
  /** 2-3 concise lines of technical specifications displayed directly under the product */
  specs: [string, string, string];
  description: string;
  variants?: ProductVariantRow[];
  keywords: string[];
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: 'all',
    label: 'Tüm Katalog',
    shortLabel: 'Tümü',
    pdfRange: 's. 1–90',
    description: 'Euroblast 2026 eksiksiz ürün portföyü',
  },
  {
    id: 'kumlama-makineleri',
    label: 'Kumlama Makineleri',
    shortLabel: 'Makineler',
    pdfRange: 's. 5–17',
    description: 'Tam otomatik, yarı otomatik, manuel, double-chamber ve kabinli kumlama sistemleri.',
  },
  {
    id: 'kumlama-holleri',
    label: 'Kumlama Holleri',
    shortLabel: 'Holler',
    pdfRange: 's. 18–19',
    description: 'Siklonik seperatörlü ve otomatik geri dönüşümlü anahtar teslim kumlama odaları.',
  },
  {
    id: 'seyyar-ekipmanlar',
    label: 'Seyyar Ekipman & Vanalar',
    shortLabel: 'Vana & Ekipman',
    pdfRange: 's. 20–27, 40–45',
    description: 'Kumlama vanaları, uzaktan kontrol valfleri, boru içi temizleme ve bağlantı grupları.',
  },
  {
    id: 'nozullar-hortumlar',
    label: 'Nozullar & Hortumlar',
    shortLabel: 'Nozul & Hortum',
    pdfRange: 's. 28–39, 58',
    description: 'Silisyum karbür, bor karbür ve tungsten karbür venturi nozullar ile aşınmaya dayanıklı hortumlar.',
  },
  {
    id: 'koruyucu-donanim',
    label: 'Kişisel Koruyucu Donanım',
    shortLabel: 'KKD & Solunum',
    pdfRange: 's. 46–57',
    description: 'CE sertifikalı kumlama maskeleri, güderi tulumlar, solunum filtreleri ve hava iklimlendirme.',
  },
  {
    id: 'kabin-ekipmanlari',
    label: 'Kabin İçi Ekipmanlar',
    shortLabel: 'Kabin İçi',
    pdfRange: 's. 60–64',
    description: 'Kabin içi vakumlu/basınçlı tabancalar, flanşlı bor karbür nozullar ve kabin eldivenleri.',
  },
  {
    id: 'asindiricilar',
    label: 'Aşındırıcı Ürünler',
    shortLabel: 'Aşındırıcılar',
    pdfRange: 's. 65–72',
    description: 'Alüminyum oksit, cam küre, garnet kumu, çelik bilya/grit ve su jeti çözümleri.',
  },
  {
    id: 'endustriyel-sistemler',
    label: 'Endüstriyel Sistemler',
    shortLabel: 'Endüstriyel',
    pdfRange: 's. 74–81',
    description: 'Aşındırıcı geri kazanım vakumları, nem alıcılar, toz toplayıcılar, ısıtıcı ve kompresörler.',
  },
  {
    id: 'boya-ekipmanlari',
    label: 'Boya Ekipmanları',
    shortLabel: 'Boya',
    pdfRange: 's. 82–87',
    description: 'Havalı ve elektrikli airless boya pompaları, Graco sistemler, tabancalar ve boyacı KKD.',
  },
  {
    id: 'olcum-cihazlari',
    label: 'Ölçüm Cihazları',
    shortLabel: 'Ölçüm',
    pdfRange: 's. 89',
    description: 'Kaplama kalınlığı, metal sertliği ve ISO 8503 yüzey pürüzlülüğü ölçüm cihazları.',
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  // 1. KUMLAMA MAKİNELERİ
  {
    id: 'tam-otomatik-seyyar',
    name: 'Tam Otomatik Seyyar Kumlama Makinesi',
    brand: 'Euroblast',
    code: '50–1000 L',
    categoryId: 'kumlama-makineleri',
    pdfPage: 6,
    image: '/assets/products/tam-otomatik-seyyar.jpg',
    specs: [
      'Çalışma Basıncı: 6–12 bar · Hidrostatik Test: 18 bar',
      'Hava Tüketimi: 4,5 m³/dk · Performans: 37 m²/s',
      'Hacim: 50 / 100 / 200 / 300 / 500 / 1000 L · SA 3 yüzey',
    ],
    description:
      'Uzaktan kumanda tetiğine eşzamanlı çalışan pnömatik kum ayar vanası ve 0,5 ms hızlı vana tepkisi ile otomatik hava tahliyesi sağlar. Tüm yedek parçaları stoklu olup tam set koruyucu ekipmanlarıyla teslim edilir.',
    variants: [
      { code: 'EB-OTO-50', model: '50 Litre Tam Otomatik', detail: 'Kompakt seyyar gövde, 6-12 bar, CE sertifikalı' },
      { code: 'EB-OTO-100', model: '100 Litre Tam Otomatik', detail: 'Orta ölçekli saha işleri, 15m hortum + 30m ikiz tetik' },
      { code: 'EB-OTO-200', model: '200 Litre Tam Otomatik', detail: 'Endüstriyel standart, RCS 200 + EBPT vana dahil' },
      { code: 'EB-OTO-300/1000', model: '300 / 500 / 1000 Litre', detail: 'Ağır sanayi kapasitesi, 1000 L üstü özel silo imalatı' },
    ],
    keywords: ['otomatik', 'kazan', 'seyyar', 'kumlama', 'rcS', 'ebpt', 'tetik', '50', '100', '200', '1000'],
  },
  {
    id: 'yari-otomatik-seyyar',
    name: 'Yarı Otomatik Seyyar Kumlama Makinesi',
    brand: 'Euroblast',
    code: '50–1000 L',
    categoryId: 'kumlama-makineleri',
    pdfPage: 7,
    image: '/assets/products/yari-otomatik-seyyar.jpg',
    specs: [
      'Çalışma Basıncı: 6–12 bar · Sıcaklık: 0–50 °C',
      'Hava Tüketimi: 4,5 m³/dk · Çelik Grit Vanası',
      'Uzaktan Kontrol: Pnömatik / Elektrikli · SA 3 temizlik',
    ],
    description:
      'Zorlu saha koşullarında yüksek performans sunan aşınmaya dayanıklı çelik grit vanası ve emniyet kilitli uzaktan kumanda tetiği ile operatör güvenliğini üst seviyede tutar.',
    variants: [
      { code: 'EB-YO-50', model: '50 / 100 Litre', detail: 'Aşınmaya dayanıklı çelik grit vanası, CE sertifikalı' },
      { code: 'EB-YO-200', model: '200 / 300 Litre', detail: 'Pnömatik veya elektrikli uzaktan kumanda seçeneği' },
      { code: 'EB-YO-500', model: '500 / 1000 Litre', detail: 'Çelik bilya, çelik grit ve mineral aşındırıcı uyumu' },
    ],
    keywords: ['yarı otomatik', 'grit vanası', 'seyyar', 'kazan', 'kumlama', 'pnomatik'],
  },
  {
    id: 'manuel-seyyar',
    name: 'Manuel Seyyar Kumlama Makinesi',
    brand: 'Euroblast',
    code: '50–1000 L',
    categoryId: 'kumlama-makineleri',
    pdfPage: 8,
    image: '/assets/products/manuel-seyyar.jpg',
    specs: [
      'Çalışma Basıncı: 6–12 bar · Hidrostatik Test: 18 bar',
      'Manuel Kum Ayar Vanası · Performans: 37 m²/s',
      'Hacim: 50–1000 L · Çelik bilya, grit ve mineral uyumlu',
    ],
    description:
      'Klasik vanalara kıyasla çok daha dayanıklı yeni nesil manuel kum ayar vanası ve güvenli manuel hava tahliyesi ile pratik, ekonomik yüzey hazırlığı sunar.',
    keywords: ['manuel', 'kumlama', 'seyyar', 'kazan', 'ekonomik', 'çelik grit'],
  },
  {
    id: 'double-chamber',
    name: 'Double-Chamber Kumlama Makinesi',
    brand: 'JungeBlast',
    code: '300 L (150+150)',
    categoryId: 'kumlama-makineleri',
    pdfPage: 9,
    image: '/assets/products/double-chamber.jpg',
    specs: [
      'Kapasite: 300 L Çift Kazan (150 L üst + 150 L alt)',
      '7/24 Kesintisiz Kumlama · Vana Tepkisi: 0,5 ms',
      'Hava Tüketimi: 7,5 m³/dk · Robotik ve otomasyon uyumlu',
    ],
    description:
      'Üst kazanın alt kazanı sürekli beslemesi sayesinde operatör tetiği bırakmadığı sürece kesintisiz kumlama sağlar. Elektrik panosundaki timerlar ile robotik hatlara doğrudan entegre edilebilir.',
    keywords: ['double chamber', 'çift kazan', 'kesintisiz', 'jungeblast', 'robotik', 'otomasyon', '300l'],
  },
  {
    id: 'contracor-manuel',
    name: 'Contracor Manuel Kumlama Kazanları',
    brand: 'Contracor',
    code: 'Z-25 / Z-50 / Z-100 / Z-200',
    categoryId: 'kumlama-makineleri',
    pdfPage: 10,
    image: '/assets/products/contracor-manuel.jpg',
    specs: [
      'Tank Kapasitesi: 25 / 50 / 100 / 200 L · Maks: 10 bar',
      'Performans: 15 m²/saat · SA-3.0 temizlik derecesi',
      'Standart CAF-0 / CAF-3 nem ayırıcı · Maks. tane: 3,5 mm',
    ],
    description:
      'Metal konstrüksiyon, köprü, rezervuar ve beton yüzeyler için Alman Contracor güvencesiyle üretilen seyyar kazanlar; kompresörden gelen nem ve yağı standart CAF nem ayırıcı ile süzer.',
    variants: [
      { code: 'Z-25', model: '25 Litre Kazan', detail: 'Çap: 306 mm · Yükseklik: 960 mm · Ağırlık: 46 kg' },
      { code: 'Z-50', model: '50 Litre Kazan', detail: 'Çap: 415 mm · Yükseklik: 1180 mm · Ağırlık: 73 kg' },
      { code: 'Z-100', model: '100 Litre Kazan', detail: 'Çap: 508 mm · Yükseklik: 1226 mm · Ağırlık: 105 kg' },
      { code: 'Z-200', model: '200 Litre Kazan', detail: 'Çap: 609 mm · Yükseklik: 1480 mm · Ağırlık: 135 kg' },
    ],
    keywords: ['contracor', 'z-25', 'z-50', 'z-100', 'z-200', 'caf-0', 'caf-3', 'manuel'],
  },
  {
    id: 'contracor-otomatik',
    name: 'Contracor Otomatik Kumlama Kazanları',
    brand: 'Contracor',
    code: 'Z-25A – Z-200A',
    categoryId: 'kumlama-makineleri',
    pdfPage: 12,
    image: '/assets/products/contracor-otomatik.jpg',
    specs: [
      'Kapasite Seçenekleri: 25, 50, 100 ve 200 Litre',
      'RCV Otomatik Valf + Çift Hava Hortumu + DMH Kol',
      'Standart CAF-0 nem ayırıcı ile yağsız ve kuru hava',
    ],
    description:
      'Operatör güvenliğini ve hava tasarrufunu maksimize eden RCV uzaktan kontrol valfi, çift hatlı hava hortumu ve deadman kumanda kolu ile komple otomatik Contracor serisi.',
    keywords: ['contracor', 'otomatik', 'rcv', 'dmh', 'kumlama kazanı', 'caf-0'],
  },
  {
    id: 'vakumlu-seyyar',
    name: 'Vakumlu Sistem Seyyar Kumlama Seti',
    brand: 'Euroblast',
    code: 'EB-VAK-SET',
    categoryId: 'kumlama-makineleri',
    pdfPage: 13,
    image: '/assets/products/vakumlu-seyyar.jpg',
    specs: [
      'Çalışma Prensibi: Tabanca içi venturi vakum emişi',
      'Düşük Çarpma Hızı · Hassas yüzeyler için ideal',
      'Uygulama: Alüminyum kalıp, ahşap, cam ve ince sac',
    ],
    description:
      'Basınçlı havanın tabanca içinde vakum oluşturmasıyla kazan içindeki aşındırıcıyı emerek püskürtür. Hassas alüminyum, ahşap ve cam yüzeylerde deformasyon olmadan temizlik sağlar.',
    keywords: ['vakumlu', 'seyyar', 'alüminyum', 'ahşap', 'cam', 'hassas', 'tabanca'],
  },
  {
    id: 'educt-o-matic',
    name: 'Educt-O-Matic Kapalı Devre Kumlama Aracı',
    brand: 'Contracor',
    code: 'EOM-6B',
    categoryId: 'kumlama-makineleri',
    pdfPage: 14,
    image: '/assets/products/educt-o-matic.jpg',
    specs: [
      'Hava İhtiyacı: 6 bar basınçta sadece 2,5 m³/dk',
      'Kapalı Devre Vakum · Toz torbası ve 6 ek başlık',
      'Kompakt tek tetik kontrolü · Tozsuz bölgesel işlem',
    ],
    description:
      'Aşındırıcıyı yüzeye püskürtüp eşzamanlı vakumlayarak toz torbasına geri toplayan portatif kapalı devre sistem. Kaynak dikişi ve lokal onarımlar için idealdir.',
    keywords: ['educt-o-matic', 'kapalı devre', 'tozsuz', 'portatif', 'contracor', '2.5'],
  },
  {
    id: 'brs-geri-donusum',
    name: 'BRS Geri Dönüşümlü Kumlama Sistemi',
    brand: 'Contracor',
    code: 'BRS-3 / BRS-5',
    categoryId: 'kumlama-makineleri',
    pdfPage: 15,
    image: '/assets/products/brs-geri-donusum.jpg',
    specs: [
      'Güç: 3,0 kW (BRS-3) / 5,5 kW (BRS-5) · 380V',
      'Siklon Geri Kazanıcı (R-350 / R-400) · Jet-Pulse filtre',
      'Filtre Alanı: 7,5–11,0 m² · 5 m vakum & kumlama hortumu',
    ],
    description:
      'Kapalı devre çalışma ortamlarında aşındırıcıyı anında geri toplayıp siklon seperatörle temizleyerek tekrar kullanıma sunan entegre mobil ünite.',
    variants: [
      { code: 'BRS-3', model: 'CBS-25 + R-350 Siklon', detail: '1800x550x1820 mm · SBC-5 nozul · 7,5 m² filtre · 3,0 kW' },
      { code: 'BRS-5', model: 'CBS-50 + R-400 Siklon', detail: '1800x550x2050 mm · SBC-6.5 nozul · 11,0 m² filtre · 5,5 kW' },
    ],
    keywords: ['brs-3', 'brs-5', 'geri dönüşümlü', 'siklon', 'jet-pulse', 'kapalı devre'],
  },
  {
    id: 'yeni-nesil-kabin',
    name: 'Yeni Nesil Vakumlu Kumlama Kabini',
    brand: 'Euroblast',
    code: 'EB-VAK-KAB',
    categoryId: 'kumlama-makineleri',
    pdfPage: 16,
    image: '/assets/products/yeni-nesil-kabin.jpg',
    specs: [
      'Hassas Kum Akış Vanası · Bor Karbür Kumlama Nozulu',
      '0,37 kW Salyangoz Fan · Aktif Jet Pulse Kartuş Filtre',
      '30W LED Projektör · Çift kapaklı U-kancalı clamp yapı',
    ],
    description:
      'Türkiye’de ilk ve tek hassas kum akış vanasına sahip ergonomik vakumlu kumlama kabini. Muhafazalı pnömatik ayak pedalı ve kendi kendini temizleyen aktif Jet Pulse toz toplama ünitesi ile donatılmıştır.',
    keywords: ['kabin', 'vakumlu kabin', 'jet pulse', 'bor karbür', 'ayak pedalı', 'yeni nesil'],
  },
  {
    id: 'basincli-kabin',
    name: 'Basınçlı Kumlama Kabini & Döner Tabla',
    brand: 'Euroblast',
    code: 'EB-CAB-PRO',
    categoryId: 'kumlama-makineleri',
    pdfPage: 17,
    image: '/assets/products/basincli-kabin.jpg',
    specs: [
      'Medya Uyumu: Çelik bilya ve çelik grit dahil ağır aşındırıcılar',
      'Yükleme Bunkeri ve Döner Tabla opsiyonları mevcut',
      'Parça ölçüsüne göre farklı kabin hacmi seçenekleri',
    ],
    description:
      'Yüksek temizleme hızı gerektiren ağır metal ve döküm parçalar için tasarlanmış basınçlı kabinler. Raylı yükleme bunkeri ve döner tabla ile ağır parçalar zahmetsizce kumlanır.',
    keywords: ['basınçlı kabin', 'döner tabla', 'bunker', 'çelik grit', 'çelik bilya'],
  },

  // 2. KUMLAMA HOLLERİ
  {
    id: 'kumlama-odasi',
    name: 'Anahtar Teslim Kumlama Odaları (Holleri)',
    brand: 'Euroblast',
    code: 'ÖZEL PROJE',
    categoryId: 'kumlama-holleri',
    pdfPage: 19,
    image: '/assets/products/kumlama-odasi.jpg',
    specs: [
      'Bileşenler: Siklonik Seperatör, Toz Toplayıcı, Basınçlı Kazan',
      'Zemin: Otomatik abrasiv geri dönüşüm haznesi & bakım çukuru',
      'Koruma: Kauçuk kaplı duvarlar & yüksek lümen aydınlatma',
    ],
    description:
      'Büyük ölçekli çelik konstrüksiyon, vagon, iş makinesi ve gemi ekipmanları için müşteri ihtiyacına özel projelendirilen manuel veya otomatik geri dönüşümlü anahtar teslim kumlama odaları.',
    keywords: ['kumlama odası', 'kumlama holü', 'anahtar teslim', 'siklonik', 'geri dönüşüm', 'kauçuk duvar'],
  },

  // 3. SEYYAR EKİPMAN & VANALAR
  {
    id: 'smv-grit-vanasi',
    name: 'SMV Çelik Grit Vanası',
    brand: 'JungeBlast',
    code: 'JB-SMV',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 21,
    image: '/assets/products/smv-grit-vanasi.jpg',
    specs: [
      'Akış Kontrolü: Hassas manuel kum ayarı',
      'İç Yapı: Değiştirilebilir aşınma dayanımlı kauçuk conta',
      'Aşındırıcı gövdeye temas etmez · Tüm gritlerle uyumlu',
    ],
    description:
      'Üstün gövde tasarımı sayesinde aşındırıcı kum vana gövdesine temas etmeden yalnızca değiştirilebilir kauçuk contadan geçer; ağır çalışma şartlarında dahi uzun servis ömrü sunar.',
    keywords: ['smv', 'çelik grit vanası', 'vana', 'kauçuk conta', 'jungeblast'],
  },
  {
    id: 'ebpt-pnomatik-vana',
    name: 'EBPT Pnömatik Kontrollü Kumlama Vanası',
    brand: 'JungeBlast',
    code: 'JB-EBPT',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 21,
    image: '/assets/products/ebpt-pnomatik-vana.jpg',
    specs: [
      'Kontrol: Pnömatik kapama mekanizması (tetik eşzamanlı)',
      'Avantaj: Hortum içi tıkanmayı önleyen anlık kesme',
      'Kullanım: Otomatik kazanlar ve robotik kumlama hatları',
    ],
    description:
      'Tetik kapandığı anda eşzamanlı olarak kum akışını keser ve hortumda birikme oluşmasını önler. Manuel otomatik kazanların yanı sıra robotik hatlarla da tam uyumludur.',
    keywords: ['ebpt', 'pnömatik vana', 'kum ayar vanası', 'robotik', 'jungeblast'],
  },
  {
    id: 'rcs-200-valf',
    name: 'RCS 200 Uzaktan Kontrol Valfi',
    brand: 'JungeBlast',
    code: 'JB-RCS200',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 24,
    image: '/assets/products/rcs-200-valf.jpg',
    specs: [
      'Tepki Süresi: Tetiğe basıldığında ultra hızlı basınçlama',
      'Uyumluluk: EBPT Pnömatik Vana ile yüksek performans',
      'Servis: Tüm iç piston, diyafram ve keçe kitleri stoklu',
    ],
    description:
      'Kumlama tetiğine basıldığında kazanı hızla basınç altına alır, tetik bırakıldığında basıncı tahliye ederek operatöre güvenli çalışma sağlar. Tüm yedek parçaları kodlu olarak temin edilir.',
    keywords: ['rcs 200', 'uzaktan kontrol valfi', 'valf', 'diyafram', 'jungeblast'],
  },
  {
    id: 'rch-kumanda-kolu',
    name: 'RCH-III & RCH Mini Uzaktan Kumanda Kolu',
    brand: 'JungeBlast',
    code: 'RCH-III / RCH-MINI',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 24,
    image: '/assets/products/rch-kumanda-kolu.jpg',
    specs: [
      'Enerji Tasarrufu: Tetik boştayken hava kaybı olmaz',
      'Emniyet: Mandal kilidi ile elden bırakınca anında durdurma',
      'Modeller: Kompakt RCH Mini ve ağır hizmet RCH-III',
    ],
    description:
      'Otomatik ve yarı otomatik kumlama kazanlarının saniyeler içinde açılıp kapanmasını sağlar. Boştayken hava kaçağı yapmadığı için kompresör enerji maliyetlerini düşürür.',
    keywords: ['rch-iii', 'rch mini', 'tetik', 'kumanda kolu', 'deadman', 'hava kaybı'],
  },
  {
    id: 'contracor-sgv-fsv',
    name: 'Contracor FSV & SGV Aşındırıcı Akış Vanaları',
    brand: 'Contracor',
    code: 'FSV / SGV',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 27,
    image: '/assets/products/contracor-sgv-fsv.jpg',
    specs: [
      'FSV (Flat Sand Valve): Garnet, cam küre, alüminyum oksit',
      'SGV (Steel Grit Valve): Çelik misket ve ağır çelik grit',
      'Bakım: Akış hattında değiştirilebilir aşınma contası',
    ],
    description:
      'Kullanılan aşındırıcı türüne göre optimize edilmiş Contracor dozajlama vanaları; mineral aşındırıcılarda FSV, agresif metalik gritlerde SGV üstün sızdırmazlık sağlar.',
    keywords: ['fsv', 'sgv', 'contracor', 'kum vanası', 'dozaj', 'grit'],
  },
  {
    id: 'contracor-rcv-dmh',
    name: 'Contracor RCV Valf & DMH Kumanda Kolu',
    brand: 'Contracor',
    code: 'RCV / DMH',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 27,
    image: '/assets/products/contracor-rcv-dmh.jpg',
    specs: [
      'RCV Valf: Basınçlı hava besleme ve tahliye kontrolü',
      'DMH Kol: Nozula sabitlenen emniyetli deadman kolu',
      'Bağlantı: Çift hava hortumu ile tam senkron çalışma',
    ],
    description:
      'DMH kumanda koluna basıldığında kazan basınçlanır ve işlem başlar; kol bırakıldığında RCV valf otomatik kapanarak kumlamayı anında durdurur.',
    keywords: ['rcv', 'dmh', 'deadman handle', 'contracor', 'uzaktan kontrol'],
  },
  {
    id: 'boru-ici-temizleme',
    name: 'Boru İçi Temizleme Araçları (JBPBT1 / PBT)',
    brand: 'JungeBlast & Contracor',
    code: 'JBPBT1 / PBT-1 / PBT-2',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 40,
    image: '/assets/products/boru-ici-temizleme.jpg',
    specs: [
      'Boru Çapı Aralığı: 50–300 mm (JBPBT1) · 75–914 mm (PBT)',
      'Uç Yapısı: Döner tungsten karbür çift nozullu başlık',
      'Merkezleme: Ayarlanabilir tekerlekli kızak mekanizması',
    ],
    description:
      'Boru hatlarının iç yüzeylerini 360° homojen biçimde pas ve boyadan arındırmak için geliştirilmiş, boru çapına göre merkezlenen döner kumlama aparatları.',
    variants: [
      { code: 'JBPBT1', model: 'JungeBlast JBPBT1', detail: 'Ø 50 – 300 mm borular için paslanmaz kızaklı gövde' },
      { code: 'PBT-1', model: 'Contracor PBT-1', detail: 'Ø 75 – 300 mm borular · 12,5 mm tungsten karbür döner uç' },
      { code: 'PBT-2', model: 'Contracor PBT-2 Rotoblast', detail: 'Ø 304,8 – 914,4 mm · 6,5 / 8,0 / 9,5 mm nozul seçeneği' },
    ],
    keywords: ['boru içi', 'jbpbt1', 'pbt-1', 'pbt-2', 'rotoblast', 'boru temizleme'],
  },
  {
    id: 'hizli-baglanti',
    name: 'Nozul Tutucular & Döküm Kurtağızları',
    brand: 'Euroblast',
    code: 'MHE / CQT / CQP',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 42,
    image: '/assets/products/hizli-baglanti.jpg',
    specs: [
      'Hortum Ölçüleri: 1/2" (13x27) – 1 1/2" (38x56 mm)',
      'Nozul Tutucu (MHE): Conta ve sabitleme vidası dahil',
      'Kurtağzı (CQT/CQP): Döküm ve plastik hızlı kaplin',
    ],
    description:
      'Kumlama hortumları arasında sızdırmaz ve emniyetli hızlı bağlantı sağlayan naylon nozul tutucular, C-tipi contalar, döküm ve plastik kurtağızları.',
    variants: [
      { code: '102029–33', model: 'MHE-0 / 3/4 / 1 / 2 / 3', detail: '1/2" (13x27mm) ile 1 1/2" (38x56mm) arası nozul tutucu' },
      { code: '34000–04', model: 'CQT-0 / 3/4 / 1 / 2 / 3', detail: 'Döküm kurtağzı kaplinler + 340055 conta' },
      { code: '41000–04', model: 'CQP-0 / 3/4 / 1 / 2 / 3', detail: 'Plastik kurtağzı kaplinler + 410055 C-tipi conta' },
    ],
    keywords: ['nozul tutucu', 'mhe', 'kurtağzı', 'cqt', 'cqp', 'kaplin', 'conta'],
  },
  {
    id: 'pirinc-fittings',
    name: 'Sarı Pirinç Fittings & Conta Grubu',
    brand: 'Euroblast',
    code: 'EB-FIT-SERİ',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 43,
    image: '/assets/products/pirinc-fittings.jpg',
    specs: [
      'Malzeme: Yüksek basınç dayanımlı sarı pirinç ve kauçuk',
      'Ürünler: Y-Fittings, redüksiyon, nipel, küresel vana, kaplin',
      'Ölçü Aralığı: 1/4" – 2" tüm seyyar kazan ve hat bağlantıları',
    ],
    description:
      'Basınçlı hava ve kumlama hatları için tüm pirinç Y-dağıtıcılar, hortum ekleri, emniyet kelepçeleri, mantar tapalar ve O-ring conta takımları stoktan temin edilir.',
    keywords: ['pirinç', 'fittings', 'nipel', 'vana', 'conta', 'o-ring', 'mantar tapa'],
  },
  {
    id: 'led-fener',
    name: "14 LED'li Kumlama Feneri & 6 Çıkışlı Trafo",
    brand: 'Euroblast',
    code: 'EB-LED14 / TRF-6',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 44,
    image: '/assets/products/led-fener.jpg',
    specs: [
      'Aydınlatma: 14 LED · Beyaz ve Sarı ışık seçenekleri',
      'Gövde: Aşınmaya ve darbeye dayanıklı metal fener',
      'Trafo: 6 adet kumlama fenerini aynı anda güvenli besleme',
    ],
    description:
      'Kumlama operatörünün nozul ucunda net görüş sağlaması için geliştirilmiş 14 LED’li beyaz/sarı fenerler ve 6 çıkışlı izole besleme trafosu.',
    keywords: ['fener', 'led', '14 led', 'trafo', 'aydınlatma', '6 çıkışlı'],
  },
  {
    id: 'hava-kollektoru',
    name: 'Basınçlı Hava Dağıtım Kollektörleri',
    brand: 'Euroblast',
    code: 'EB-KOL',
    categoryId: 'seyyar-ekipmanlar',
    pdfPage: 45,
    image: '/assets/products/hava-kollektoru.jpg',
    specs: [
      'Donanım: Emniyet ventili, manometre, küresel vanalar',
      'İmalat: İstenilen ölçü ve çıkış sayısına göre özel üretim',
      'Yapı: Ağır şantiye koşullarına uygun dayanıklı ayak',
    ],
    description:
      'Tek bir ana kompresör hattından birden fazla kumlama kazanına veya maskeye dengeli, manometre kontrollü basınçlı hava dağıtımı sağlar.',
    keywords: ['kollektör', 'hava dağıtım', 'manometre', 'emniyet ventili', 'küresel vana'],
  },

  // 4. NOZULLAR & HORTUMLAR
  {
    id: 'sic-venturi-nozul',
    name: 'Venturi Silisyum Karbür (SiC) Nozullar',
    brand: 'JungeBlast',
    code: 'JBVCP140 – JBVCP220',
    categoryId: 'nozullar-hortumlar',
    pdfPage: 28,
    image: '/assets/products/sic-venturi-nozul.jpg',
    specs: [
      'Delik Çapı: 4,8 / 6,5 / 8,0 / 9,5 / 11,0 / 12,5 mm',
      'Maks. Kullanım Süresi: 600 saat · Uzunluk: 140–220 mm',
      'Kılıf & Diş: Alüminyum-Poliüretan kılıf · Klasik diş uyumlu',
    ],
    description:
      'Tungsten karbür nozullara göre çok daha hafif olan SiC Venturi nozullar, alüminyum oksit, silisyum karbür ve çelik grit gibi agresif aşındırıcılarda uzun ömür sunar.',
    variants: [
      { code: 'JBVCP140-4.8', model: 'Venturi 4.8 x 140 mm', detail: 'Delik Çapı: 4,8 mm · Uzunluk: 140 mm' },
      { code: 'JBVCP140-6.5', model: 'Venturi 6.5 x 140 mm', detail: 'Delik Çapı: 6,5 mm · Uzunluk: 140 mm' },
      { code: 'JBVCP145-8.0', model: 'Venturi 8.0 x 145 mm', detail: 'Delik Çapı: 8,0 mm · Uzunluk: 145 mm' },
      { code: 'JBVCP170-9.5', model: 'Venturi 9.5 x 170 mm', detail: 'Delik Çapı: 9,5 mm · Uzunluk: 170 mm' },
      { code: 'JBVCP195-11.0', model: 'Venturi 11.0 x 195 mm', detail: 'Delik Çapı: 11,0 mm · Uzunluk: 195 mm' },
      { code: 'JBVCP220-12.5', model: 'Venturi 12.5 x 220 mm', detail: 'Delik Çapı: 12,5 mm · Uzunluk: 220 mm' },
    ],
    keywords: ['nozul', 'silisyum karbür', 'sic', 'venturi', 'jbvcp', '600 saat', 'jungeblast'],
  },
  {
    id: 'b4c-venturi-nozul',
    name: 'Venturi Bor Karbür (B₄C) Nozullar',
    brand: 'JungeBlast',
    code: 'JBVB140 – JBVB220',
    categoryId: 'nozullar-hortumlar',
    pdfPage: 29,
    image: '/assets/products/b4c-venturi-nozul.jpg',
    specs: [
      'Delik Çapı: 4,8 – 12,5 mm · Uzunluk: 140–220 mm',
      'Maks. Kullanım Süresi: 1000 saat · Ultra hafif gövde',
      'Malzeme: Yüksek kaliteli Bor Karbür + Alüminyum kılıf',
    ],
    description:
      'Tungsten ve silisyum karbür nozullara kıyasla maksimum aşınma direnci ve hafiflik sağlayan Bor Karbür (B₄C) Venturi serisi, yoğun endüstriyel vardiyalarda maliyet avantajı sağlar.',
    variants: [
      { code: 'JBVB140-4.8', model: 'Venturi 4.8 x 140 mm', detail: 'Delik Çapı: 4,8 mm · 1000 saat ömür' },
      { code: 'JBVB140-6.5', model: 'Venturi 6.5 x 140 mm', detail: 'Delik Çapı: 6,5 mm · 1000 saat ömür' },
      { code: 'JBVB145-8.0', model: 'Venturi 8.0 x 145 mm', detail: 'Delik Çapı: 8,0 mm · 1000 saat ömür' },
      { code: 'JBVB170-9.5', model: 'Venturi 9.5 x 170 mm', detail: 'Delik Çapı: 9,5 mm · 1000 saat ömür' },
      { code: 'JBVB195-11.0', model: 'Venturi 11.0 x 195 mm', detail: 'Delik Çapı: 11,0 mm · 1000 saat ömür' },
      { code: 'JBVB220-12.5', model: 'Venturi 12.5 x 220 mm', detail: 'Delik Çapı: 12,5 mm · 1000 saat ömür' },
    ],
    keywords: ['bor karbür', 'b4c', 'venturi', 'jbvb', '1000 saat', 'nozul', 'jungeblast'],
  },
  {
    id: 'stick-up-nozul',
    name: 'Bor Karbür Stick-Up (Hortum İçi) Nozullar',
    brand: 'JungeBlast',
    code: 'JB-SG100 / JB-SH100',
    categoryId: 'nozullar-hortumlar',
    pdfPage: 30,
    image: '/assets/products/stick-up-nozul.jpg',
    specs: [
      'Hortum Uyumu: 25 mm (SG100) ve 32 mm (SH100) hortum içi',
      'Delik Çapı: 6,0 / 8,0 / 10,0 mm · Uzunluk: 100 mm',
      'Maks. Ömür: 1000 saat · Dar alan kumlaması için ideal',
    ],
    description:
      'Nozul tutucu gerektirmeden doğrudan 25 mm veya 32 mm hortum içine takılan, dar boşluk ve ulaşılması güç yüzeyler için geliştirilmiş bor karbür nozul serisi.',
    variants: [
      { code: 'JB-SG100-6/8/10', model: '25 mm Stick-Up (B₄C)', detail: '6,0 / 8,0 / 10,0 mm x 100 mm · 25 mm hortum uyumlu' },
      { code: 'JB-SH100-6/8/10', model: '32 mm Stick-Up (B₄C)', detail: '6,0 / 8,0 / 10,0 mm x 100 mm · 32 mm hortum uyumlu' },
    ],
    keywords: ['stick-up', 'hortum içi', 'sg100', 'sh100', 'dar alan', 'bor karbür'],
  },
  {
    id: 'fan-nozul',
    name: 'JungeBlast SiC Fan Nozulları',
    brand: 'JungeBlast',
    code: '5333 / 5334 / 5335',
    categoryId: 'nozullar-hortumlar',
    pdfPage: 32,
    image: '/assets/products/fan-nozul.jpg',
    specs: [
      'Püskürtme Aralığı: 2,0 / 2,5 / 3,0 x 22 mm yelpaze çıkış',
      'Maks. Servis Ömrü: 1000 saat · Silisyum Karbür (SiC)',
      'Avantaj: Hassas yüzeylerde dalgalanmayı önleyen homojen desen',
    ],
    description:
      'Düz yarıklı çıkış geometrisi sayesinde ince sac, ahşap ve hassas yüzeylerde iz bırakmadan geniş yelpaze desenli homojen kumlama yüzeyi elde edilmesini sağlar.',
    variants: [
      { code: '5333', model: '2.0 x 22 mm Fan Nozul', detail: 'Silisyum Karbür · Püskürtme Aralığı: 2,0 mm' },
      { code: '5334', model: '2.5 x 22 mm Fan Nozul', detail: 'Silisyum Karbür · Püskürtme Aralığı: 2,5 mm' },
      { code: '5335', model: '3.0 x 22 mm Fan Nozul', detail: 'Silisyum Karbür · Püskürtme Aralığı: 3,0 mm' },
    ],
    keywords: ['fan nozul', 'yelpaze', '5333', '5334', '5335', 'hassas yüzey'],
  },
  {
    id: 'acili-nozul',
    name: '45° Açılı Bor Karbür Kumlama Nozulları',
    brand: 'JungeBlast',
    code: 'JBCN-6.5 / 8.0 / 9.5',
    categoryId: 'nozullar-hortumlar',
    pdfPage: 33,
    image: '/assets/products/acili-nozul.jpg',
    specs: [
      'Püskürtme Açısı: 45° · Delik Çapı: 6,5 / 8,0 / 9,5 mm',
      'Uzunluk: 120 mm · Maks. Ömür: 1000 saat (Bor Karbür)',
      'Kullanım: Dar köşeler, flanş arkaları ve zor noktalar',
    ],
    description:
      '45° kavisli bor karbür gövdesi ile düz nozulların erişemediği köşe, kanal ve profil arkalarının tam açıyla kumlanmasını sağlar.',
    keywords: ['açılı nozul', '45 derece', 'jbcn', 'köşe', 'bor karbür'],
  },
  {
    id: 'ipbn-360-nozul',
    name: '360° Boru İçi Kumlama Nozulu (IPBN / UIPF)',
    brand: 'JungeBlast',
    code: 'JBIPBN / JB-UIPF-360L',
    categoryId: 'nozullar-hortumlar',
    pdfPage: 34,
    image: '/assets/products/ipbn-360-nozul.jpg',
    specs: [
      'Boru Çapı: 3/4"–2" (UIPF-360L) ve 2"–5" (IPBN)',
      'Desen: Konik uç ile 360° dairesel püskürtme',
      'Bağlantı: Standart klasik nozul tutucu ile uyumlu',
    ],
    description:
      'Konik saptırıcı ucuna çarpan basınçlı kum 360° dairesel olarak boru iç çeperine yayılır. İnce ve orta çaplı boruların iç temizliğinde hızlı ve eksiksiz çözüm sunar.',
    variants: [
      { code: 'JBIPBN', model: 'JB-IPBN-360° (2"–5")', detail: 'Delik Çapı: 8,0 mm · Uzunluk: 75 mm' },
      { code: 'JB-UIPF-360L-1', model: 'UIPF-360L-1 (3/4"–2")', detail: '50 mm klasik nozul tutuculara uyumlu' },
      { code: 'JB-UIPF-360L-2', model: 'UIPF-360L-2 (3/4"–2")', detail: '19 x 33 mm hortumlara uyumlu' },
    ],
    keywords: ['360', 'boru içi', 'ipbn', 'uipf', 'dairesel'],
  },
  {
    id: 'sulu-kumlama-nozul',
    name: 'JungeBlast & Contracor Sulu Kumlama Nozulları',
    brand: 'JungeBlast & Contracor',
    code: 'JB-WINS / WINB / WBA / WBN',
    categoryId: 'nozullar-hortumlar',
    pdfPage: 36,
    image: '/assets/products/sulu-kumlama-nozul.jpg',
    specs: [
      'Performans: Kuru kumlamaya kıyasla %20 daha yüksek verim',
      'Çevre Dostu: Tozsuz çalışma · SA-3.0 temizlik derecesi',
      'Seçenekler: SiC (600s), B₄C (1000s) ve Tungsten WBA/WBN',
    ],
    description:
      'Basınçlı kum akışına su enjekte ederek tozumayı tamamen bastıran sulu kumlama nozulları ve WBA ataşmanı. Şehir içi, tersane ve gıda/kimya tesislerinde tozsuz temizlik sağlar.',
    variants: [
      { code: 'JB-WINS-8/10', model: 'JungeBlast WINS (SiC)', detail: '8,0 / 10,0 mm Silisyum Karbür · 600 saat ömür' },
      { code: 'JB-WINB-8/10', model: 'JungeBlast WINB (B₄C)', detail: '8,0 / 10,0 mm Bor Karbür · 1000 saat ömür' },
      { code: '10112000', model: 'Contracor WBA Ataşman', detail: 'Tungsten karbür kol düzeneği · 50 mm alüminyum diş' },
      { code: '10112002–07', model: 'Contracor WBN Nozullar', detail: '5,0 / 6,5 / 8,0 / 9,5 mm · 32 mm veya 3/4" giriş' },
    ],
    keywords: ['sulu kumlama', 'tozsuz', 'wins', 'winb', 'wba', 'wbn', 'su enjeksiyon'],
  },
  {
    id: 'contracor-nozullar',
    name: 'Contracor Performer & Tungsten Karbür Nozullar',
    brand: 'Contracor',
    code: 'Performer 400 / 600 / 1000',
    categoryId: 'nozullar-hortumlar',
    pdfPage: 38,
    image: '/assets/products/contracor-nozullar.jpg',
    specs: [
      'Servis Ömrü: 400s (Tungsten), 600s (SiC), 1000s (Bor Karbür)',
      'Çaplar: 5,0 – 12,5 mm Venturi, Kısa, Stick-Up, ATC/BTC 45°',
      'Özel Tip: PTC-360°L (19–50 mm) & PTC-360° (60–125 mm)',
    ],
    description:
      'Renk kodlu koruyucu kılıflarıyla kolay ayırt edilen Contracor Performer nozul ailesi, yüksek aşınma direnci ve tutarlı hava-kum karışım profili sunar.',
    keywords: ['contracor', 'performer 400', 'performer 600', 'performer 1000', 'tungsten', 'atc', 'btc'],
  },
  {
    id: 'extra-blast-hortum',
    name: 'EXTRA BLAST Kumlama & Hava Hortumları',
    brand: 'Contracor',
    code: 'EXTRA BLAST / DMH / BAH',
    categoryId: 'nozullar-hortumlar',
    pdfPage: 58,
    image: '/assets/products/extra-blast-hortum.jpg',
    specs: [
      'Basınç: Maks. 12 bar çalışma · 36 bar patlama basıncı',
      'Aşınma Direnci: Maks. 60 mm³ (DIN ISO 4649) · Antistatik',
      'Hava Hortumları: DMH 6mm Çift Hortum & BAH Solunum (20/40m)',
    ],
    description:
      '-30°C ila +80°C çalışma aralığına sahip, dokuma takviyeli ve <1 MOhm antistatik NR/BR iç tüplü ağır hizmet kumlama hortumları ile ikiz tetik/solunum hortumları.',
    keywords: ['hortum', 'extra blast', '12 bar', '36 bar', 'antistatik', 'dmh', 'bah', 'solunum hortumu'],
  },

  // 5. KİŞİSEL KORUYUCU DONANIM
  {
    id: 'jupiter-maske',
    name: 'Jüpiter Serisi CE Sertifikalı Kumlama Maskesi',
    brand: 'JungeBlast',
    code: 'A-100 JÜPİTER',
    categoryId: 'koruyucu-donanim',
    pdfPage: 46,
    image: '/assets/products/jupiter-maske.jpg',
    specs: [
      'Sertifika: PPE [(EU) 2016/425] EN 14052:2012+A1:2012',
      'Türkiye’nin ilk ve tek yerli CE sertifikalı kumlama maskesi',
      'Tam Yedek Parça: Mylar lens, vizör, pelerin ve süspansiyon stoklu',
    ],
    description:
      'Göz, yüz, boyun ve omuz bölgesini maksimum konforla korur. Geniş görüş penceresi, optimum hava akışı ve tamamen değiştirilebilir 20 kalem stoklu yedek parça desteğine sahiptir.',
    keywords: ['jüpiter', 'maske', 'ce sertifikalı', 'en 14052', 'kask', 'pelerin', 'jungeblast'],
  },
  {
    id: 'comfort-maske',
    name: 'Comfort & Aspect PRO Kumlama Maskeleri',
    brand: 'Contracor',
    code: 'COMFORT / ASPECT PRO',
    categoryId: 'koruyucu-donanim',
    pdfPage: 50,
    image: '/assets/products/comfort-maske.jpg',
    specs: [
      'Süspansiyon: 6 noktalı ayarlanabilir konforlu başlık',
      'Görüş & Güvenlik: Hava akış göstergesi · Değiştirilebilir lens',
      'Aspect PRO: Geniş panoramik vizör ve entegre mandal toka',
    ],
    description:
      'Alman Contracor PRO Series kumlama kaskları; dahili hava akış göstergesi, basınç regülatörü, pamuklu boyunluk ve dayanıklı naylon pelerini ile tam operatör koruması sağlar.',
    keywords: ['comfort', 'aspect', 'contracor', 'kumlama maskesi', 'pro series', 'kask'],
  },
  {
    id: 'guderi-tulum',
    name: 'Güderi Kumlama Tulumları, Ceket & Eldivenler',
    brand: 'Euroblast',
    code: 'EB-GUD-SERİ',
    categoryId: 'koruyucu-donanim',
    pdfPage: 48,
    image: '/assets/products/guderi-tulum.jpg',
    specs: [
      'Ön Yüz: Aşınmanın yoğun olduğu bölgelerde 2 mm güderi deri',
      'Arka Yüz: Nefes alabilen %100 pamuk gabardin kumaş',
      'Ekipmanlar: Güderi önlük, ceket-pantolon ve içi astarlı eldiven',
    ],
    description:
      'Kumlama ve kaynak işlemlerinde geri seken aşındırıcı partiküllere ve yüksek sürtünmeye karşı dayanıklı 2 mm güderi deri ve konforlu pamuk gabardin kombinasyonu.',
    keywords: ['güderi', 'tulum', 'eldiven', 'önlük', 'ceket', '2 mm', 'koruyucu'],
  },
  {
    id: 'solunum-filtresi',
    name: 'Solunum Hava Filtresi & CCT İklimlendirme',
    brand: 'JungeBlast & Contracor',
    code: 'JB-SHF / BAF / CCT',
    categoryId: 'koruyucu-donanim',
    pdfPage: 56,
    image: '/assets/products/solunum-filtresi.jpg',
    specs: [
      'Filtrasyon: %99,9 verim · Etial 171 alüminyum gövde',
      'Kartuş: Contracor AFC Aktif Karbon (450 saat ömür)',
      'CCT Klima: Maskeye giden havayı ±20 °C ısıtma / soğutma',
    ],
    description:
      'Kompresörden gelen yağlı, nemli ve dumanlı havayı %99,9 oranında temizleyerek birden fazla operatöre güvenli solunum havası sağlar. CCT klima ile sıcak ve soğuk ortamlarda maske içi konforu optimize eder.',
    variants: [
      { code: 'JB-SHF-2/5', model: 'JungeBlast Solunum Filtresi', detail: 'Standart 2 çıkışlı (5 çıkışa kadar artırılabilir) · Regülatörlü' },
      { code: 'CONTRACOR-BAF', model: 'Contracor BAF Filtre Sehpası', detail: '0,5 mikrona kadar %98 partikül & yoğuşma tutma' },
      { code: 'CONTRACOR-AFC', model: 'Contracor AFC Kartuş', detail: '6 katmanlı aktif karbon & alümina · 450 saat servis ömrü' },
      { code: 'CONTRACOR-CCT', model: 'CCT Solunum Kliması', detail: 'Giriş hava sıcaklığına göre ±20 °C ısıtma / soğutma' },
    ],
    keywords: ['solunum filtresi', 'baf', 'afc', 'cct', 'klima', 'aktif karbon', '%99.9'],
  },

  // 6. KABİN İÇİ EKİPMANLAR
  {
    id: 'vakumlu-tabanca-nozul',
    name: 'Vakumlu Kabin Tabancası & Flanşlı B₄C Nozul',
    brand: 'Euroblast',
    code: '19770085-6/8/10/12',
    categoryId: 'kabin-ekipmanlari',
    pdfPage: 61,
    image: '/assets/products/vakumlu-tabanca-nozul.jpg',
    specs: [
      'Nozul Çapları: 6,0 / 8,0 / 10,0 / 12,0 mm x 85 mm',
      'Ömür & Ağırlık: Tungsten’e göre %50 uzun ömür, %80 daha hafif',
      'Tabanca: Ters vakum etkili alüminyum gövde enjeksiyon tipi',
    ],
    description:
      'Vakumlu kumlama kabinleri için özel üretilen ters vakumlu enjeksiyon tabancası ve alüminyum korumalı flanşlı Bor Karbür (B₄C) kabin nozulları.',
    variants: [
      { code: '19770085-6', model: '6.0 mm x 85 mm (B₄C)', detail: 'Kumlama kabinleri için flanşlı bor karbür nozul' },
      { code: '19770085-8', model: '8.0 mm x 85 mm (B₄C)', detail: 'Kumlama kabinleri için flanşlı bor karbür nozul' },
      { code: '19770085-10', model: '10.0 mm x 85 mm (B₄C)', detail: 'Kumlama kabinleri için flanşlı bor karbür nozul' },
      { code: '19770085-12', model: '12.0 mm x 85 mm (B₄C)', detail: 'Kumlama kabinleri için flanşlı bor karbür nozul' },
    ],
    keywords: ['kabin tabancası', 'flanşlı nozul', 'bor karbür', '19770085', 'vakumlu'],
  },
  {
    id: 'gx-tabanca',
    name: 'GX Manuel & GA Otomatik Kabin Tabancaları',
    brand: 'Contracor',
    code: 'GX / GA / GXT / GXB / GAB',
    categoryId: 'kabin-ekipmanlari',
    pdfPage: 62,
    image: '/assets/products/gx-tabanca.jpg',
    specs: [
      'Nozullar: GXT Tungsten (400s) · GXB / GAB Bor Karbür (1000s)',
      'Çaplar: 6 / 8 / 10 mm nozul · 2,4 / 3,2 / 4,0 / 5,0 mm hava jeti',
      'Bakım: El aleti gerektirmeyen tırtıklı somun ile hızlı değişim',
    ],
    description:
      'Özel tasarım karıştırma haznesiyle sabit aşındırıcı akışı sağlayan GX manuel ve sabit braketli GA otomatik kabin tabancaları.',
    keywords: ['gx', 'ga', 'gxt', 'gxb', 'gab', 'kabin tabanca', 'hava jeti', 'contracor'],
  },
  {
    id: 'kabin-eldiven',
    name: 'RGA & RGS Kumlama Kabini Eldivenleri',
    brand: 'Contracor',
    code: 'RGA / RGS (600–800 mm)',
    categoryId: 'kabin-ekipmanlari',
    pdfPage: 64,
    image: '/assets/products/kabin-eldiven.jpg',
    specs: [
      'Uzunluk Seçenekleri: 600 mm ve 800 mm tek parça dikişsiz',
      'Yapı: Doğal kauçuk · Pamuk astarlı · Statik şok önleyici',
      'Yüzey: RGA pürüzlü kaydırmaz tutuş · RGS düz esnek yapı',
    ],
    description:
      'Yüksek hissiyat ve üstün esneklik sağlayan dikişsiz doğal kauçuk kabin eldivenleri; RGA modeli pürüzlü yüzeyi sayesinde ağır parçaların kaymasını önler.',
    keywords: ['kabin eldiveni', 'rga', 'rgs', '600 mm', '800 mm', 'pamuk astar'],
  },

  // 7. AŞINDIRICI ÜRÜNLER
  {
    id: 'beyaz-aluminyum-oksit',
    name: 'Beyaz Alüminyum Oksit',
    brand: 'Euroblast',
    code: 'PEPA F008 – F220',
    categoryId: 'asindiricilar',
    pdfPage: 66,
    image: '/assets/products/beyaz-aluminyum-oksit.jpg',
    specs: [
      'Sertlik: 9 Mohs · Saflık: %99,73 Al₂O₃ (Demir içermez)',
      'Erime Noktası: ~2050 °C · Özgül Ağırlık: 3,9–4,1 g/cm³',
      'Tane İriliği: F008–F220 (53–2800 µm) · 25 kg çuval / 1t Big Bag',
    ],
    description:
      'Elektrik ark ocaklarında yüksek saflıkta kalsine edilmiş alüminyum oksitten üretilir. Demir içermediği için paslanmaz çelik, titanyum, cam ve havacılık parçalarında kontaminasyon oluşturmaz.',
    keywords: ['beyaz alüminyum oksit', 'korund', '9 mohs', 'demir içermez', 'pepa', 'f008', 'f220'],
  },
  {
    id: 'kahverengi-aluminyum-oksit',
    name: 'Kahverengi Alüminyum Oksit',
    brand: 'Euroblast',
    code: 'PEPA F008 – F220',
    categoryId: 'asindiricilar',
    pdfPage: 67,
    image: '/assets/products/kahverengi-aluminyum-oksit.jpg',
    specs: [
      'Sertlik: 9 Mohs · İçerik: %99,85 Al₂O₃ · Köşeli yapı',
      'Erime Noktası: ~1950 °C · Dökme Ağırlık: 1,5–2,1 g/cm³',
      'Kullanım: Islak/kuru kumlama, yüzey pürüzlendirme ve kalıp temizliği',
    ],
    description:
      'Elmastan sonra ikinci en sert mineral olan elektro korund grubudur. Otomotiv, havacılık, metalizasyon ve boya öncesi yüzey hazırlığında çok yüksek tekrar kullanım ömrüne sahiptir.',
    keywords: ['kahverengi alüminyum oksit', 'boksit', 'korund', '9 mohs', 'aşındırıcı'],
  },
  {
    id: 'pembe-aluminyum-oksit',
    name: 'Pembe Alüminyum Oksit',
    brand: 'Euroblast',
    code: 'EKR 36 / 46 / 180 / 200',
    categoryId: 'asindiricilar',
    pdfPage: 68,
    image: '/assets/products/pembe-aluminyum-oksit.jpg',
    specs: [
      'Sertlik: 9 Mohs · Saflık: %99,30 Al₂O₃ (Krom oksit füzyonu)',
      'Erime Noktası: ~2050 °C · Özgül Ağırlık: 3,9–4,1 g/cm³',
      'Uygulama: Hassas kalıp, motor mili ve metrolojik parça kumlama',
    ],
    description:
      'Alüminyum oksidin belirli oranda krom cevheri ile füzyonu sonucu elde edilen yüksek kesme kabiliyetli agresif aşındırıcı; hassas taşlama ve kalıp temizliğinde üstün sonuç verir.',
    keywords: ['pembe alüminyum oksit', 'ekr', 'krom', '9 mohs', 'kalıp temizliği'],
  },
  {
    id: 'cam-kureler',
    name: 'Cam Küreler (Glass Beads)',
    brand: 'Euroblast',
    code: '0–800 µm Metrik',
    categoryId: 'asindiricilar',
    pdfPage: 69,
    image: '/assets/products/cam-kureler.jpg',
    specs: [
      'Sertlik: 6 Mohs · Yuvarlak tane · Özgül Ağırlık: 1,5–1,6 g/cm³',
      'Sağlık & Çevre: Serbest silika ve kurşun içermez (Silikozis riski yok)',
      'Tane İriliği: 0–50 µm ile 600–800 µm arası 10 farklı elek boyutu',
    ],
    description:
      'Parça yüzeyinde boyutsal aşınma yaratmadan temiz, parlak ve satenimsi bir yüzey elde edilmesini sağlar. Paslanmaz çelik, alüminyum ve kalıp parlatmada tercih edilir.',
    keywords: ['cam küre', 'glass bead', 'saten', '6 mohs', 'silikasız', 'parlatma'],
  },
  {
    id: 'garnet-kumu',
    name: 'Garnet Kumu (Kumlama & Waterjet)',
    brand: 'Euroblast',
    code: '12/20 – 240 MESH',
    categoryId: 'asindiricilar',
    pdfPage: 70,
    image: '/assets/products/garnet-kumu.jpg',
    specs: [
      'Sertlik: 6–7,5 Mohs · Yoğunluk: 3,5–4,3 g/cm³ (Doğal mono kristalin)',
      'Mesh Boyutları: 12/20, 20/40, 30/60, 80, 120, 180, 200, 240',
      'Avantaj: Suyu absorbe etmez, toz oluşturmaz, toksik değildir',
    ],
    description:
      'Yüksek dayanımlı doğal granat mineralinden elde edilen Garnet kumu, düşük sarfiyatıyla hem kuru/sulu kumlamada hem de yüksek basınçlı su jeti (waterjet) kesimde en ekonomik çözümdür.',
    keywords: ['garnet', 'waterjet', 'su jeti', '80 mesh', '30/60', 'doğal kum', 'su jeti'],
  },
  {
    id: 'celik-bilya-grit',
    name: 'Çelik Bilyalar & Çelik Grit (Martenzitik)',
    brand: 'Euroblast',
    code: 'S110–S780 / G10–G120',
    categoryId: 'asindiricilar',
    pdfPage: 72,
    image: '/assets/products/celik-bilya-grit.jpg',
    specs: [
      'Mikroyapı: Temperlenmiş Martenzit · Yoğunluk: Min 7,2 gr/cm³',
      'Sertlik: Bilya 40–52 HRC · Grit G(45–50) / GL(53–58) / GP(56–61) / GH(62+)',
      'Verimlilik: Düşük karbona göre %20 daha yüksek temizleme verimi',
    ],
    description:
      'Karbon (%0,80–1,20) ve mangan takviyeli endüksiyon ergitme martenzitik çelik bilya ve gritler; yüksek kinetik enerji aktarımı ile dökümhane, tersane ve çelik konstrüksiyonda uzun çevrim ömrü sunar.',
    keywords: ['çelik bilya', 'çelik grit', 'martenzit', 's330', 'g40', 'hrc', 'shot', 'grit'],
  },

  // 8. ENDÜSTRİYEL SİSTEMLER
  {
    id: 'ebv-vakum-makinesi',
    name: 'EBV Aşındırıcı Geri Kazanım (Vakum) Makineleri',
    brand: 'Euroblast',
    code: 'EBV 101 – EBV 111',
    categoryId: 'endustriyel-sistemler',
    pdfPage: 75,
    image: '/assets/products/ebv-vakum-makinesi.jpg',
    specs: [
      'Giriş Hacmi: 340 – 5750 m³/saat · Güç: 7,5 – 132 kW',
      'Basınç Farkı: 400–500 mbar · Blower & PLC kontrollü',
      'İşlev: Çelik grit ve bilyayı yatay/dikey vakumlayıp ayrıştırma',
    ],
    description:
      'Kumlama holleri ve gemi tankları gibi ortamlara dağılan çelik grit, bilya ve mineralleri vakumlayarak toplayan ve granülleri ayrıştırıp sisteme geri kazandıran ağır hizmet üniteleri.',
    variants: [
      { code: 'EBV 101', model: 'GM 7 L · 7,5 kW', detail: '340 m³/saat · 400 mbar · 3500 rpm' },
      { code: 'EBV 103', model: 'GM 15 L · 22 kW', detail: '800 m³/saat · 500 mbar · 3840 rpm' },
      { code: 'EBV 106', model: 'GM 35 S · 45 kW', detail: '2000 m³/saat · 500 mbar · 3260 rpm' },
      { code: 'EBV 109', model: 'GM 80 L · 90 kW', detail: '4000 m³/saat · 500 mbar · 2470 rpm' },
      { code: 'EBV 111', model: 'GM 130 L · 132 kW', detail: '5750 m³/saat · 500 mbar · 1830 rpm' },
    ],
    keywords: ['ebv', 'vakum makinesi', 'geri kazanım', 'blower', 'plc', '132 kw'],
  },
  {
    id: 'contracor-geri-kazanim',
    name: 'Contracor Aşındırıcı Kum Geri Kazanım Makinesi',
    brand: 'Contracor',
    code: 'CR-REC-200/300',
    categoryId: 'endustriyel-sistemler',
    pdfPage: 76,
    image: '/assets/products/contracor-geri-kazanim.jpg',
    specs: [
      'Pompa: Elektrikli yüksek performanslı vakum pompası',
      'Filtre: Otomatik Jet-Pulse kendi kendini temizleyen sistem',
      'Uyumluluk: 200 L ve 300 L Euroblast kazanlara doğrudan montaj',
    ],
    description:
      'Elektrikle çalışan vakum pompası ve Jet-Pulse filtre ünitesiyle kullanılmış kumu toplar, tozdan arındırır ve doğrudan 200–300 litrelik kumlama kazanının silosuna besler.',
    keywords: ['contracor', 'geri kazanım', 'jet-pulse', '200 litre', '300 litre'],
  },
  {
    id: 'edhf-nem-alici',
    name: 'Euroblast EDHF / EDHFC Nem Alıcılar',
    brand: 'Euroblast',
    code: 'EDHF 1201 – EDHFC 1217',
    categoryId: 'endustriyel-sistemler',
    pdfPage: 77,
    image: '/assets/products/edhf-nem-alici.jpg',
    specs: [
      'Hava Kapasitesi: 250 – 15.000 m³/saat · Yenilenme: 120 °C',
      'Teknoloji: Silika jel rotor, PLC kontrol ve proses fanı',
      'Amaç: Kumlama ve boyama sırasında çiğlenme noktasını koruma',
    ],
    description:
      'Silika jel rotorlu adsorpsiyon nem alıcılar; kapalı tanklar, gemi blokları ve boya kabinlerinde ortam nemini kontrol altına alarak paslanmayı ve boya hatalarını önler.',
    variants: [
      { code: 'EDHF 1201–1204', model: '250 – 2000 m³/saat', detail: 'Toplam Güç: 2,37 – 18,97 kW · 120 °C' },
      { code: 'EDHF 1206–1210', model: '4000 – 8000 m³/saat', detail: 'Toplam Güç: 37,93 – 75,87 kW · 120 °C' },
      { code: 'EDHFC 1213–1214', model: '12000 – 15000 m³/saat', detail: 'Toplam Güç: 113,8 – 142,3 kW · PLC Üniteli' },
    ],
    keywords: ['nem alıcı', 'edhf', 'edhfc', 'silika jel', 'dehumidifier', '15000'],
  },
  {
    id: 'edc-toz-toplayici',
    name: 'Euroblast EDC Toz Toplayıcı Makineler',
    brand: 'Euroblast',
    code: 'EDC 1301 – EDC 1309',
    categoryId: 'endustriyel-sistemler',
    pdfPage: 78,
    image: '/assets/products/edc-toz-toplayici.jpg',
    specs: [
      'Hava Debisi: 1.500 – 40.000 m³/saat geniş kapasite',
      'Motor Gücü: 3 kW – 30 kW yüksek verimli fan motorları',
      'Bakım: Minimum bakım maliyeti ve yüksek filtrasyon verimi',
    ],
    description:
      'Kumlama odaları, kabinler ve endüstriyel üretim hatlarından çıkan yoğun tozu vakumlayarak çalışma alanını temiz ve yönetmeliklere uygun tutar.',
    variants: [
      { code: 'EDC 1301–1303', model: '1500 – 5000 m³/saat', detail: 'Motor: 3 – 5,5 kW' },
      { code: 'EDC 1304–1306', model: '8000 – 15000 m³/saat', detail: 'Motor: 7,5 – 11 kW' },
      { code: 'EDC 1307–1309', model: '20000 – 40000 m³/saat', detail: 'Motor: 15 – 30 kW' },
    ],
    keywords: ['toz toplayıcı', 'edc', 'filtrasyon', '40000', 'vakum'],
  },
  {
    id: 'eht-isitici',
    name: 'Euroblast EHT Endüstriyel Isıtıcılar',
    brand: 'Euroblast',
    code: 'EHT 1401 – EHT 1410',
    categoryId: 'endustriyel-sistemler',
    pdfPage: 79,
    image: '/assets/products/eht-isitici.jpg',
    specs: [
      'Kapasite: 300 – 4.500 m³/saat · Sıcaklık Artışı: +80 °C',
      'Rezistans Gücü: 7,5 kW – 110 kW kademeli ısıtma',
      'Kullanım: Boyama öncesi yüzey ve ortam sıcaklığı şartlandırma',
    ],
    description:
      'Soğuk hava koşullarında boya uygulaması için yüzeyi ve ortam havasını +80 °C sıcaklık artışı ile ideal kürlenme koşullarına getirir.',
    keywords: ['ısıtıcı', 'eht', 'rezistans', '110 kw', 'boya kurutma'],
  },
  {
    id: 'ef-proses-fan',
    name: 'Euroblast EF Endüstriyel Proses Fanlar',
    brand: 'Euroblast',
    code: 'EF 100 – EF 1500',
    categoryId: 'endustriyel-sistemler',
    pdfPage: 80,
    image: '/assets/products/ef-proses-fan.jpg',
    specs: [
      'Debi Aralığı: 1.000 – 15.000 m³/saat güçlü emiş/üfleme',
      'Motor Gücü: 0,75 kW – 15 kW sürekli çalışma uyumlu',
      'Gövde: Ağır hizmet tipi dayanıklı metal salyangoz gövde',
    ],
    description:
      'Kumlama ve yüzey işlem kabinlerinde etkin hava sirkülasyonu ve kontrollü proses havası taşınması için tasarlanmış yüksek verimli santrifüj fanlar.',
    keywords: ['proses fan', 'ef 100', 'ef 1500', 'salyangoz fan', 'havalandırma'],
  },
  {
    id: 'kompresor-hava-tanki',
    name: 'Kompresörler ve Hava Tankları (EVKS 22)',
    brand: 'Euroblast',
    code: 'EVKS SERİSİ',
    categoryId: 'endustriyel-sistemler',
    pdfPage: 81,
    image: '/assets/products/kompresor-hava-tanki.jpg',
    specs: [
      'Tipler: Pistonlu ve Vidalı endüstriyel hava kompresörleri',
      'Hava Tankları: Farklı litre ve yüksek bar basınç seçenekleri',
      'Uygulama: Kumlama, boyama ve kesintisiz fabrika hava hatları',
    ],
    description:
      'Kumlama ve yüzey işlem tesislerinin ihtiyaç duyduğu yüksek debili ve kararlı basınçlı havayı kesintisiz sağlayan vidalı/pistonlu kompresörler ve basınçlı hava tankları.',
    keywords: ['kompresör', 'hava tankı', 'evks 22', 'vidalı kompresör', 'pistonlu'],
  },

  // 9. BOYA EKİPMANLARI
  {
    id: 'hasco-boya-pompasi',
    name: 'HASCO 30.1 & 68.1 Havalı Airless Boya Pompaları',
    brand: 'Hasco / Euroblast',
    code: '30.1 / 68.1 HASCO',
    categoryId: 'boya-ekipmanlari',
    pdfPage: 83,
    image: '/assets/products/hasco-boya-pompasi.jpg',
    specs: [
      'Basınç Oranı: 28:1 (220 bar) ve 68:1 (468 bar) pistonlu',
      'Maks. Debi: 3,64 Lt/Dk (30.1) · 11 Lt/Dk (68.1)',
      'Hava Girişi: 3–7 bar · Gemi, çelik ve koruyucu kaplama',
    ],
    description:
      'Yüksek viskoziteli epoksi ve koruyucu kaplamaların tersane, çelik konstrüksiyon ve ağır metal yüzeylere yüksek basınçla uygulanması için pnömatik airless pompalar.',
    variants: [
      { code: '30.1 HASCO', model: '28:1 Oran · 220 Bar', detail: '3,64 Lt/Dk · Maks. Meme: 0.021" · 30 kg' },
      { code: '68.1 HASCO', model: '68:1 Oran · 468 Bar', detail: '11 Lt/Dk · Maks. Meme: 0.055" · 95 kg' },
    ],
    keywords: ['hasco', '30.1', '68.1', 'havalı airless', 'boya pompası', '468 bar', 'gemi boyama'],
  },
  {
    id: 'elektrikli-airless',
    name: '6900 & 7900 Elektrikli Airless Boya Pompaları',
    brand: 'Euroblast',
    code: '6900 / 7900 PLUS',
    categoryId: 'boya-ekipmanlari',
    pdfPage: 84,
    image: '/assets/products/elektrikli-airless.jpg',
    specs: [
      'Motor: 3000 W (6900) ve 4000 W (7900) Fırçasız (Brushless)',
      'Basınç & Debi: 230 bar · 3,6 Lt/Dk (6900) / 5 Lt/Dk (7900)',
      'Smart Control: Sabit püskürtme basıncı · Duvar, metal, gemi',
    ],
    description:
      'Kompresör gerektirmeyen Smart Control dijital basınç kontrollü elektrikli pistonlu airless makineler; şantiye ve fabrika içi boya uygulamalarında yüksek hız sağlar.',
    variants: [
      { code: '6900 PLUS', model: '3000 W Fırçasız', detail: '230 Bar · 3,6 Lt/Dk · Maks. Meme: 0.031" · 33 kg' },
      { code: '7900 PLUS', model: '4000 W Fırçasız', detail: '230 Bar · 5,0 Lt/Dk · Maks. Meme: 0.035" · 40 kg' },
    ],
    keywords: ['6900', '7900', 'elektrikli airless', 'brushless', 'smart control', '230 bar'],
  },
  {
    id: 'graco-king-merkur',
    name: 'Graco King & Merkur Airless Boya Pompaları',
    brand: 'Graco',
    code: 'KING XL / MERKUR X48–X72',
    categoryId: 'boya-ekipmanlari',
    pdfPage: 85,
    image: '/assets/products/graco-king-merkur.jpg',
    specs: [
      'Graco King (XL3400–XL10000): 88–500 bar · 8,7–25,4 Lt/dk',
      'Graco Merkur (X48 / X72): 330–500 bar · XTR504 / XTR704 tabanca',
      'Sektör: Rafineri, açık deniz platformu, vagon, depolama tankı',
    ],
    description:
      'Dünya standardı Graco King ve Merkur pnömatik airless pompalar; en yoğun solventsiz kaplamalarda dahi donma ve pulsasyon yapmadan kesintisiz püskürtme sağlar.',
    variants: [
      { code: 'KING XL3400', model: '217–262 bar · 11–12,9 lt/dk', detail: '180–220 cc devir başı çıkış · 7 bar hava' },
      { code: 'KING XL6500', model: '313–500 bar · 8,7–17 lt/dk', detail: '145–290 cc devir başı çıkış · 5,5–7 bar hava' },
      { code: 'MERKUR X48', model: '330 bar (4800 psi)', detail: '4,5 lt/dk · XTR504 tabanca (0.019" meme) · 45 kg' },
      { code: 'MERKUR X72', model: '500 bar (7200 psi)', detail: '3,0 lt/dk · XTR704 tabanca (0.019" meme) · 45 kg' },
    ],
    keywords: ['graco', 'king', 'merkur', 'xl6500', 'x48', 'x72', 'airless', '500 bar'],
  },
  {
    id: 'xtr-boya-tabanca',
    name: 'XTR / XHF Boya Tabancaları, Hortum & Ekipmanlar',
    brand: 'Graco / Euroblast',
    code: 'XTR / XHF / KİTLER',
    categoryId: 'boya-ekipmanlari',
    pdfPage: 86,
    image: '/assets/products/xtr-boya-tabanca.jpg',
    specs: [
      'Tabancalar: XHF ve XTR yüksek basınçlı airless tabancalar',
      'Yedek & Sarf: Kelebek-meme, pompa tamir takımı, yüksek basınç filtre',
      'Yardımcı: Boya karıştırıcılar ve renk kodlu yüksek basınç hortumları',
    ],
    description:
      'Airless boya pompalarının tüm tabanca, kelebek meme, manifold/tabanca filtresi, pnömatik karıştırıcı ve orijinal Graco tamir takımı ihtiyaçları stoktan karşılanır.',
    keywords: ['xtr', 'xhf', 'boya tabancası', 'kelebek', 'meme', 'tamir takımı', 'filtre', 'karıştırıcı'],
  },
  {
    id: 'boya-koruyucu-tulum',
    name: 'Boyama Kişisel Koruyucu Ekipmanları',
    brand: 'Euroblast & Dräger',
    code: 'EB-BOYA-KKD',
    categoryId: 'boya-ekipmanlari',
    pdfPage: 87,
    image: '/assets/products/boya-koruyucu-tulum.jpg',
    specs: [
      'Tulumlar: Non-woven su itici, anti-pilling ve kumaş boyacı tulumları',
      'Maskeler: Tam yüz ve Dräger yarım yüz gaz/buhar maskeleri',
      'Filtre: Organik buhar ve partikül kartuşları & tek kullanımlık maske',
    ],
    description:
      'Boya uygulamalarında solvent buharı ve boya serpintisine karşı tam koruma sunan hafif, antistatik boyacı tulumları ile Dräger solunum maskeleri.',
    keywords: ['boyacı tulumu', 'non woven', 'dräger', 'tam yüz maske', 'yarım yüz', 'filtre'],
  },

  // 10. ÖLÇÜM CİHAZLARI
  {
    id: 'olcum-cihazlari',
    name: 'Kaplama Kalınlığı, Sertlik & Pürüzlülük Cihazları',
    brand: 'Elcometer / Positector / Werth',
    code: 'A456 / 6000 / WERTH',
    categoryId: 'olcum-cihazlari',
    pdfPage: 89,
    image: '/assets/products/olcum-cihazlari.jpg',
    specs: [
      'Kalınlık Ölçüm: Elcometer A456, Positector 6000, Werth KG-6000FN',
      'Sertlik & Pürüzlülük: Werth KHL-40B Metal Sertlik & KRT-5000B',
      'Komparatör: ISO 8503 Çelik Misket (25–100 µm) & Grit (25–150 µm)',
    ],
    description:
      'Kumlama sonrası yüzey profilinin (ISO 8503 komparatör ve dijital pürüzlülük cihazı) ve boya sonrası kuru film kaplama kalınlığının uluslararası standartlarda doğrulanması için profesyonel test cihazları.',
    variants: [
      { code: 'ELCOMETER-A456', model: 'Elcometer A456', detail: 'Dijital kuru film kaplama kalınlığı ölçüm cihazı' },
      { code: 'POSITECTOR-6000', model: 'DeFelsko Positector 6000', detail: 'Ferrous / Non-Ferrous kaplama kalınlığı ölçer' },
      { code: 'WERTH-KG6000', model: 'WERTH KG-6000FN', detail: 'Çift problu kaplama kalınlığı ölçüm cihazı' },
      { code: 'WERTH-KHL40B', model: 'WERTH KHL-40B', detail: 'Portatif Leeb metal sertlik ölçüm cihazı' },
      { code: 'WERTH-KRT5000B', model: 'WERTH KRT-5000B', detail: 'Dijital yüzey pürüzlülük (Ra/Rz) ölçüm cihazı' },
      { code: 'ISO-8503', model: 'Contracor / Rubert Komparatör', detail: 'Grit (25–150 µm) ve Misket (25–100 µm) plakaları' },
    ],
    keywords: ['elcometer', 'a456', 'positector', '6000', 'werth', 'khl-40b', 'krt-5000b', 'komparatör', 'iso 8503', 'ölçüm'],
  },
];
