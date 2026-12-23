/* ==========================================================================
   FADILOĞLU GRUP — Interactive Catalog, Hero Switcher & Corporate Quote Logic
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '905325196649';

  /* ---------- 1. STICKY HEADER SCROLL STATE ---------- */
  const siteHeader = document.getElementById('siteHeader');
  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  /* ---------- 2. CURATED PRODUCT CATALOG (REAL UPLOADED ASSETS) ---------- */
  const CATEGORY_LABELS = {
    'is-elbiseleri': 'İş Elbiseleri',
    medikal: 'Medikal Kıyafetler',
    'is-guvenligi': 'İş Güvenliği & Ayakkabı',
    'yangin-guvenligi': 'Yangın Güvenliği',
    'kamera-sistemleri': 'Kamera Sistemleri',
  };

  const PRODUCTS = [
    // YENİ SEZON ÖNE ÇIKAN ÜRÜNLER
    {
      sku: 'FG-ELB-19',
      category: 'is-elbiseleri',
      title: 'İş Yeleği — Çok Cepli Model',
      img: 'assets/img/elb-is-yelegi-cok-cepli.jpg',
      desc: 'Dik yaka tasarımlı, rüzgar koruyucu, fermuarlı göğüs ve yan cepli, 4 renk seçenekli kurumsal iş yeleği.',
      specs: ['Siyah, lacivert, gri ve kırmızı renk seçenekleri', 'Nefes alan dayanıklı kumaş ve rüzgar koruması', 'Göğüs ve sırt kurumsal nakış/baskı uyumlu'],
    },
    {
      sku: 'FG-ELB-20',
      category: 'is-elbiseleri',
      title: 'İş Pantolonu — İş Giyim Serisi',
      img: 'assets/img/elb-is-pantolonu-seri.jpg',
      desc: 'Fonksiyonel kargo cepli, opsiyonel reflektif şeritli ve nefes alan kumaşlı saha iş pantolonu.',
      specs: ['Lacivert, gri ve siyah renk seçenekleri', 'Opsiyonel paça reflektif şerit uygulaması', 'Dayanıklı, esnek ve rahat hareket imkanı'],
    },
    {
      sku: 'FG-ELB-21',
      category: 'is-elbiseleri',
      title: 'Polar Ceket — Siyah Kurumsal Seri',
      img: 'assets/img/elb-polar-ceket-siyah.jpg',
      desc: 'Üstün ısı yalıtımı, yüksek yaka koruması ve kaliteli fermuarlı cepleriyle 4 mevsim konforlu polar ceket.',
      specs: ['Yumuşak, hafif ve nefes alan polar kumaş', 'Yüksek yaka ile soğuk hava ve rüzgar koruması', 'Fermuarlı yan cepler ve kurumsal nakış alanı'],
    },
    {
      sku: 'FG-ELB-22',
      category: 'is-elbiseleri',
      title: 'Polo Yaka Tişört — İş Giyim Serisi',
      img: 'assets/img/elb-polo-yaka-kirmizi.jpg',
      desc: 'Kaliteli pike kumaşlı, kontrast kol detaylı ve kurumsal nakış uygulamalı 6 renkli polo yaka iş tişörtü.',
      specs: ['Kırmızı, lacivert, gri, siyah, beyaz ve mavi renkler', 'Nefes alan kaliteli pike dokuma kumaş', 'Kurumsal nakış ve baskı uygulamasına hazır'],
    },
    {
      sku: 'FG-ELB-23',
      category: 'is-elbiseleri',
      title: 'İş Tişörtü — Bisiklet Yaka',
      img: 'assets/img/elb-bisiklet-yaka-tisort.jpg',
      desc: 'Hafif, nefes alan konforlu kumaş ve dayanıklı dikiş yapısıyla sıcak çalışma alanları için ideal bisiklet yaka tişört.',
      specs: ['Terletmeyen nefes alabilir pamuklu kumaş', 'Dayanıklı yaka ve kol dikiş yapısı', 'Kurumsal baskı ve nakış uygulaması'],
    },
    {
      sku: 'FG-ELB-24',
      category: 'is-elbiseleri',
      title: 'İş Tişörtü — V Yaka Cepli',
      img: 'assets/img/elb-v-yaka-cepli-tisort.jpg',
      desc: 'Göğüs cepli, sarı kol biyeli ve nefes alan konforlu kumaşlı V yaka kurumsal iş tişörtü.',
      specs: ['Fonksiyonel göğüs cebi üzerinde logo alanı', 'Hafif, rahat ve uzun ömürlü kumaş', 'Kurumsal kullanıma uygun modern kesim'],
    },
    {
      sku: 'FG-MED-04',
      category: 'medikal',
      title: 'Sağlık Çalışanları İçin Hemşire Kıyafeti',
      img: 'assets/img/med-hemsire-yesil.jpg',
      desc: 'Nefes alan, hafif, esnek ve kolay bakım sağlayan yeşil medikal hemşire ve sağlık personeli takımı.',
      specs: ['Kadın ve erkek ergonomik V yaka kesim', 'Bağcıklı bel ve geniş fonksiyonel cepler', 'Sık yıkamaya dayanıklı, esnek medikal kumaş'],
    },
    {
      sku: 'FG-YNG-10',
      category: 'yangin-guvenligi',
      title: 'ESFR Sprinkler (Early Suppression Fast Response)',
      img: 'assets/img/yng-esfr-sprinkler.jpg',
      desc: 'Yüksek tavanlı depo ve lojistik merkezleri için geniş alanlı ve hızlı tepkili ESFR yangın sprinkleri.',
      specs: ['Erken bastırma ve hızlı tepki (Quick Response)', 'Yüksek tavanlı depo ve lojistik tesislerine ideal', 'Uluslararası yangın güvenlik standartlarına uygun'],
    },
    {
      sku: 'FG-YNG-11',
      category: 'yangin-guvenligi',
      title: 'Yangın Dolabı — Ayaklı Model',
      img: 'assets/img/yng-dolap-ayakli.jpg',
      desc: 'Ø25 / Ø32 hortum seçenekli, elektrostatik toz boyalı ve dış ortam kullanımına uygun ayaklı yangın dolabı.',
      specs: ['Dayanıklı sac gövde ve elektrostatik toz boya', 'Ø25 / Ø32 makaralı hortum seçenekleri', 'Dış mekan, fabrika ve şantiye sahalarına uygun'],
    },
    {
      sku: 'FG-YNG-12',
      category: 'yangin-guvenligi',
      title: 'Dekoratif Yangın Dolabı — Duvar Tipi Siyah',
      img: 'assets/img/yng-dolap-dekoratif.jpg',
      desc: 'Modern ofis, otel ve plazalar için mat siyah elektrostatik boyalı, TS EN 671-1 uyumlu dekoratif yangın dolabı.',
      specs: ['Modern ve estetik siyah kapaklı tasarım', 'TS EN 671-1 standartlarına tam uyum', 'Dayanıklı metal gövde ve kolay duvar montajı'],
    },
    {
      sku: 'FG-YNG-13',
      category: 'yangin-guvenligi',
      title: 'Sprinkler Yangın Söndürme Sistemi',
      img: 'assets/img/yng-sprinkler-sistem.jpg',
      desc: 'NFPA ve TS EN standartlarına uygun, projelendirmeden devreye almaya anahtar teslim otomatik sprinkler sistemi.',
      specs: ['Erken algılama ve otomatik yangın söndürme', 'NFPA / TS EN standartlarına uygun mühendislik', 'Projeden devreye almaya anahtar teslim kurulum'],
    },
    {
      sku: 'FG-KAM-03',
      category: 'kamera-sistemleri',
      title: 'Kamera Güvenlik Sistemleri — Anahtar Teslim Kurulum',
      img: 'assets/img/kam-guvenlik-kurulum.jpg',
      desc: 'Dome, Bullet, PTZ kameralar ve DVR/NVR kayıt cihazlarıyla 7/24 canlı izleme, mobil erişim ve teknik destek.',
      specs: ['Yüksek çözünürlüklü 7/24 canlı izleme ve kayıt', 'Telefon ve tabletten uzaktan mobil erişim', 'Profesyonel montaj, periyodik bakım ve destek'],
    },

    // İŞ ELBİSELERİ
    {
      sku: 'FG-ELB-01',
      category: 'is-elbiseleri',
      title: 'Kurumsal İş Elbiseleri Koleksiyonu',
      img: 'assets/img/elb-koleksiyon.jpg',
      desc: 'Mont, kargo pantolon, polo tişört, reflektörlü yelek ve tulumdan oluşan tam saha seti.',
      specs: ['Kurumsal logo nakış & baskı uyumlu', 'Yüksek yırtılma ve sürtünme dayanımı', 'Tüm bedenlerde stoklu ve özel üretim'],
    },
    {
      sku: 'FG-ELB-02',
      category: 'is-elbiseleri',
      title: 'Softshell İş Ceketi',
      img: 'assets/img/elb-softshell-ceket.jpg',
      lightBg: true,
      desc: 'Rüzgar ve suya dayanıklı, reflektör şeritli ve fermuarlı çok cepli profesyonel softshell ceket.',
      specs: ['Nefes alabilen 3 katmanlı softshell kumaş', 'Kol ve omuzda reflektör güvenlik şeritleri', 'Göğüs ve sırt kurumsal logo uygulama alanı'],
    },
    {
      sku: 'FG-ELB-03',
      category: 'is-elbiseleri',
      title: 'Kurumsal Polar & Yelek Serisi',
      img: 'assets/img/elb-polar-yelek-set.jpg',
      desc: 'Soğuk hava koşullarında yüksek ısı yalıtımı sunan hafif, rüzgar korumalı polar ve yelek koleksiyonu.',
      specs: ['Anti-pilling (tüylenmez) yüksek gramaj polar', 'Ergonomik kesim ile gün boyu hareket özgürlüğü', 'Kadın ve erkek kalıp seçenekleri'],
    },
    {
      sku: 'FG-ELB-04',
      category: 'is-elbiseleri',
      title: 'Reflektörlü Kurumsal Sweatshirt',
      img: 'assets/img/elb-sweatshirt.jpg',
      lightBg: true,
      desc: 'Lacivert-gri-sarı kontrast biye detaylı, kol şeritli ağır gramajlı pamuklu iş sweatshirtü.',
      specs: ['3 iplik yüksek dayanımlı pamuk karışımlı kumaş', 'Ribana manşet ve bel detayı', 'Kurumsal renk kombinasyonlarına uyumlu'],
    },
    {
      sku: 'FG-ELB-05',
      category: 'is-elbiseleri',
      title: 'Reflektörlü Uzun Kollu İş Gömleği',
      img: 'assets/img/elb-is-gomlegi.jpg',
      desc: 'Antrasit-gri çift renkli, sarı biye detaylı, körüklü göğüs cepli ve reflektörlü teknik iş gömleği.',
      specs: ['Terletmeyen nefes alabilir gabardin dokuma', 'Çift kapaklı fonksiyonel göğüs cepleri', 'Gece ve loş alanlarda görünürlük şeritleri'],
    },
    {
      sku: 'FG-ELB-06',
      category: 'is-elbiseleri',
      title: 'Reflektörlü İnşaat & Saha Yeleği',
      img: 'assets/img/elb-reflektorlu-yelek.jpg',
      desc: 'Yüksek görünürlüklü neon sarı ve reflektör şeritli, kimlik kartı cepli ve D-halkalı saha yeleği.',
      specs: ['EN ISO 20471 yüksek görünürlük standardına uygun', 'Şeffaf kimlik cebi ve telsiz askı aparatı', 'Ön ve arka kurumsal baskı alanı'],
    },
    {
      sku: 'FG-ELB-07',
      category: 'is-elbiseleri',
      title: 'Takviyeli Kargo İş Pantolonu',
      img: 'assets/img/elb-kargo-pantolon.jpg',
      desc: 'Diz bölgesi takviyeli, çok cepli, esnek yapılı haki-siyah saha iş pantolonu.',
      specs: ['Aşınmaya dayanıklı Cordura tipi diz takviyesi', 'Metre, telefon ve el aleti için kargo cepler', 'Reflektör biye detayı ile ekstra güvenlik'],
    },
    {
      sku: 'FG-ELB-08',
      category: 'is-elbiseleri',
      title: 'Lacivert Reflektörlü İş Pantolonu',
      img: 'assets/img/elb-lacivert-pantolon.jpg',
      desc: 'Paça reflektör şeritli, rahat kalıplı ve yoğun yıkamaya dayanıklı klasik lacivert iş pantolonu.',
      specs: ['Solmaya dayanıklı sanforlu gabardin kumaş', 'Çift sıra paça reflektör bantları', 'Geniş yan ve arka cepler'],
    },
    {
      sku: 'FG-ELB-09',
      category: 'is-elbiseleri',
      title: 'Su Geçirmez Reflektörlü İş Montu',
      img: 'assets/img/elb-yagmurluk-mont.jpg',
      desc: 'Kapüşonlu, rüzgar ve yağmur geçirmeyen, çift reflektör şeritli dış mekan saha montu.',
      specs: ['Su itici kaplamalı dayanıklı dış kumaş', 'Rüzgar patlı ön fermuar ve kapaklı alt cepler', 'Kış ve yağışlı mevsim saha çalışmalarına ideal'],
    },
    {
      sku: 'FG-ELB-10',
      category: 'is-elbiseleri',
      title: 'Kışlık Parka / Kaban İş Montu',
      img: 'assets/img/elb-kislik-kaban.jpg',
      lightBg: true,
      desc: 'İçi sıcak tutan astarlı, kontrast sarı detaylı ve reflektörlü ağır kış koşulları iş montu.',
      specs: ['Yüksek soğuk koruması sağlayan dolgu astar', 'Telsiz ve kalem cepli fonksiyonel ön tasarım', 'Dayanıklı dış yüzey ve kolay temizlenebilir yapı'],
    },
    {
      sku: 'FG-ELB-11',
      category: 'is-elbiseleri',
      title: 'Askılı İş Tulumu Serisi',
      img: 'assets/img/elb-askili-tulum.jpg',
      desc: 'Ayarlanabilir omuz askılı, güçlendirilmiş diz bölgeli, 5 farklı kurumsal renk seçeneğiyle iş tulumu.',
      specs: ['Lacivert, antrasit, turuncu, gri ve saks mavi', 'Güçlendirilmiş dikiş ve diz takviyesi', 'Göğüs fermuarlı cep ve geniş yan cepler'],
    },
    {
      sku: 'FG-ELB-12',
      category: 'is-elbiseleri',
      title: 'Tam Boy Reflektörlü İş Tulumu',
      img: 'assets/img/elb-tam-tulum.jpg',
      lightBg: true,
      desc: 'Tek parça tam koruma sağlayan, kol ve paça reflektörlü, fermuarlı sanayi ve bakım tulumu.',
      specs: ['Atölye, bakım-onarım ve ağır sanayi uyumlu', 'Kolay giyilebilen çift yönlü ön fermuar', 'Yüksek hareket kabiliyeti sunan kalıp'],
    },
    {
      sku: 'FG-ELB-13',
      category: 'is-elbiseleri',
      title: 'Polo Yaka İş Tişörtleri (6 Renk)',
      img: 'assets/img/elb-polo-renkler.jpg',
      desc: 'Nefes alan pike kumaşlı, 6 farklı renk seçeneğiyle kurumsal polo yaka iş tişörtleri.',
      specs: ['%100 pamuk / pamuk-polyester pike seçenekleri', 'Formunu koruyan yaka ve kol ribanası', 'Göğüs ve sırt nakış/baskı uygulaması'],
    },
    {
      sku: 'FG-ELB-14',
      category: 'is-elbiseleri',
      title: 'Uzun Kollu Polo İş Tişörtü',
      img: 'assets/img/elb-polo-uzun.jpg',
      desc: 'Mevsim geçişleri için ideal, kontrast omuz şeritli uzun kollu kurumsal polo iş tişörtü.',
      specs: ['Yumuşak dokulu nefes alabilen kumaş', 'Sarı-gri omuz biyesi ile modern kurumsal görünüm', 'Sık yıkamaya dayanıklı renk kalıcılığı'],
    },
    {
      sku: 'FG-ELB-15',
      category: 'is-elbiseleri',
      title: 'Antrasit-Sarı İş Tişörtü',
      img: 'assets/img/elb-tisort-antrasit.jpg',
      desc: 'Sıcak çalışma ortamları için hafif, terletmeyen ve dinamik kesimli kurumsal bisiklet yaka tişört.',
      specs: ['Nefes alabilen penye kumaş', 'Kontrast sarı yan ve omuz detayları', 'Kolay bakım ve hızlı kuruma'],
    },
    {
      sku: 'FG-ELB-16',
      category: 'is-elbiseleri',
      title: 'Kırmızı-Siyah Kurumsal Polar Mont',
      img: 'assets/img/elb-kirmizi-polar.jpg',
      desc: 'Omuz ve kol bölgesi siyah takviyeli, tam fermuarlı, sıcak tutan kırmızı kurumsal polar ceket.',
      specs: ['Yüksek ısı yalıtımı sağlayan kalın polar', 'Fermuarlı yan ve kol cepleri', 'Yangın ve acil durum ekipleri için ideal renk'],
    },
    {
      sku: 'FG-ELB-17',
      category: 'is-elbiseleri',
      title: 'Antrasit Polar İş Yeleği',
      img: 'assets/img/elb-antrasit-polar-yelek.jpg',
      desc: 'Ofis, depo ve saha geçişlerinde pratik kullanım sunan dik yakalı antrasit polar yelek.',
      specs: ['Hafif ve sıcak tutan anti-pilling polar', 'Fermuarlı göğüs ve yan cepler', 'Göğüs ve sırt nakış uygulamasına hazır'],
    },
    {
      sku: 'FG-ELB-18',
      category: 'is-elbiseleri',
      title: 'Reflektörlü Çok Cepli İş Yeleği',
      img: 'assets/img/elb-mavi-yelek.jpg',
      desc: 'Saks mavi-gri kombinasyonlu, göğüs reflektörlü ve çok cepli teknik personel yeleği.',
      specs: ['Dayanıklı gabardin dış kumaş ve konforlu astar', 'Telsiz, kalem ve not defteri için özel cepler', 'Ön ve arka reflektör güvenlik şeridi'],
    },

    // MEDİKAL KIYAFETLER
    {
      sku: 'FG-MED-01',
      category: 'medikal',
      title: 'Doktor Önlüğü & Medikal Takımlar',
      img: 'assets/img/med-doktor.jpg',
      desc: 'Uzun ve kısa doktor önlükleri ile nefes alabilen kumaştan üretilmiş kurumsal doktor takımları.',
      specs: ['İşlevsel ve ergonomik kesim', 'Kolay ütülenen, uzun ömürlü alpaka/terikoton kumaş', 'Hastane ve klinik logosu nakış uygulaması'],
    },
    {
      sku: 'FG-MED-02',
      category: 'medikal',
      title: 'Hemşire Formaları (Scrubs)',
      img: 'assets/img/med-hemsire.jpg',
      desc: 'Açık mavi, lacivert ve bordo renk seçenekleriyle terletmeyen, esnek ve konforlu hemşire takımları.',
      specs: ['Uzun nöbetlerde üstün hareket özgürlüğü', 'Nefes alabilen likralı terikoton kumaş', 'Sık yıkamaya ve yüksek ısıya dayanıklı'],
    },
    {
      sku: 'FG-MED-03',
      category: 'medikal',
      title: 'Cerrahi Takımlar (Ameliyathane)',
      img: 'assets/img/med-cerrahi.jpg',
      desc: 'Ameliyathane ve steril alanlar için antibakteriyel yapıda, 60°C yıkamaya dayanıklı cerrahi takımlar.',
      specs: ['Yeşil, lacivert, bordo ve açık mavi seçenekler', 'Antibakteriyel ve terletmeyen hafif doku', '60°C endüstriyel yıkama dayanımı'],
    },

    // İŞ GÜVENLİĞİ (KKD) & AYAKKABI
    {
      sku: 'FG-KKD-01',
      category: 'is-guvenligi',
      title: 'İş Güvenliği Ayakkabıları Serisi',
      img: 'assets/img/kkd-ayakkabi-seri.jpg',
      desc: 'Spor tasarımlı, hafif, kaymaz tabanlı ve koruyucu burunlu S1P / S3 iş güvenliği ayakkabıları.',
      specs: ['EN ISO 20345 iş güvenliği standartlarına uygun', 'Hafif kompozit/çelik koruyucu burun', 'SRC kaymaz ve şok emici taban teknolojisi'],
    },
    {
      sku: 'FG-KKD-02',
      category: 'is-guvenligi',
      title: 'S3 Korumalı Ağır Saha İş Botu',
      img: 'assets/img/kkd-is-botu.jpg',
      lightBg: true,
      desc: 'Zorlu şantiye ve sanayi zeminleri için bilek destekli, su itici ve delinmeye dirençli iş botu.',
      specs: ['Yüksek aşınma dirençli çift yoğunluklu PU taban', 'Burun darbe koruması ve yağa dayanıklı taban', 'Nefes alan iç astar ile gün boyu konfor'],
    },
    {
      sku: 'FG-KKD-03',
      category: 'is-guvenligi',
      title: 'Tam Yüz & Yarım Yüz Solunum Maskeleri',
      img: 'assets/img/kkd-solunum-tam.jpg',
      desc: 'Kimyasal buhar, gaz ve ince tozlara karşı filtreli tam yüz, yarım yüz ve FFP2/FFP3 maske setleri.',
      specs: ['Değiştirilebilir aktif karbon ve partikül filtreler', 'Yüze tam oturan hipoalerjenik silikon conta', 'Kimya, boya, kaynak ve tozlu ortamlar için ideal'],
    },
    {
      sku: 'FG-KKD-04',
      category: 'is-guvenligi',
      title: 'Göz, Solunum & İşitme Koruyucu Setler',
      img: 'assets/img/kkd-goz-solunum.jpg',
      desc: 'Buğu önleyici koruyucu gözlükler, ventilli FFP2/FFP3 toz maskeleri ve konforlu kulak tıkaçları.',
      specs: ['EN 166 darbeye dayanıklı şeffaf/sarı gözlükler', 'CE sertifikalı ventilli partikül maskeleri', 'Tek seferde komple personel KKD seti tedariki'],
    },
    {
      sku: 'FG-KKD-05',
      category: 'is-guvenligi',
      title: 'İşitme Koruyucu Kulaklık & Tıkaçlar',
      img: 'assets/img/kkd-kulaklik.jpg',
      desc: 'Yüksek desibelli üretim ve şantiye alanları için ayarlanabilir kafa bantlı kulaklıklar ve tıkaçlar.',
      specs: ['Yüksek SNR gürültü azaltma performansı', 'Yumuşak yastıklı ergonomik kulak kapları', 'İpli ve kutulu hijyenik kulak tıkacı seçenekleri'],
    },
    {
      sku: 'FG-KKD-06',
      category: 'is-guvenligi',
      title: 'Paraşüt Tipi Emniyet Kemeri & Lanyard',
      img: 'assets/img/kkd-emniyet-kemeri.jpg',
      desc: 'Yüksekte çalışma güvenliği için şok emicili lanyard ve çelik karabinalı tam vücut emniyet kemeri.',
      specs: ['EN 361 & EN 355 yüksekte çalışma standartları', 'Sırt ve göğüs D-halkası bağlantı noktaları', 'Ayarlanabilir omuz ve bacak kolonları'],
    },
    {
      sku: 'FG-KKD-07',
      category: 'is-guvenligi',
      title: 'Çok Amaçlı İş Eldivenleri Serisi',
      img: 'assets/img/kkd-eldiven-set.jpg',
      lightBg: true,
      desc: 'Kesilmeye, ısıya, kimyasala ve mekanik darbelere karşı nitril, deri, kaynak ve örgü iş eldivenleri.',
      specs: ['EN 388 mekanik risk ve EN 407 ısı koruma seçenekleri', 'Kaynakçı, montaj, kimyasal ve genel kullanım', 'Koli bazlı kurumsal toptan tedarik'],
    },
    {
      sku: 'FG-KKD-08',
      category: 'is-guvenligi',
      title: 'Beybi Nitril Kaplı İş Eldiveni',
      img: 'assets/img/kkd-beybi-eldiven.jpg',
      lightBg: true,
      desc: 'Yüksek tutuş gücü ve yağ dayanımı sunan, sarı nitril kaplamalı orijinal Beybi koruyucu eldiven.',
      specs: ['Yağlı ve ıslak yüzeylerde kaymaz kavrama', 'Nefes alan pamuklu astar ile terleme azaltma', 'İnşaat, lojistik ve genel sanayi için standart'],
    },

    // YANGIN GÜVENLİĞİ
    {
      sku: 'FG-YNG-01',
      category: 'yangin-guvenligi',
      title: 'Pano Söndürme Sistemleri (FM-200 / Novec)',
      img: 'assets/img/yng-pano-sondurme.jpg',
      desc: 'Elektrik panoları ve kritik kabinler için otomatik algılama ve temiz gazlı anında söndürme sistemi.',
      specs: ['FM-200 / Novec 1230 kalıntısız temiz söndürme gazı', 'Otomatik algılama, kontrol paneli ve ikaz-alarm', 'Minimum hasar ile elektrik kesintisini önler'],
    },
    {
      sku: 'FG-YNG-02',
      category: 'yangin-guvenligi',
      title: 'Yangın Söndürme Tüpleri & Dolum',
      img: 'assets/img/yng-tupler.jpg',
      desc: '2 kg, 6 kg, 12 kg KKT / CO2 ve 50 kg tekerlekli arabalı TSE belgeli yangın söndürme tüpleri.',
      specs: ['TSE ve CE sertifikalı yüksek performanslı tüpler', 'Periyodik dolum, basınç testi ve bakım hizmeti', 'Araç, ofis, fabrika ve depo standartlarına uygun'],
    },
    {
      sku: 'FG-YNG-03',
      category: 'yangin-guvenligi',
      title: 'Yangın Dolabı (Hortum & Tüp Bölmeli)',
      img: 'assets/img/yng-dolap.jpg',
      desc: 'EN 671-1 standartlarına uygun, yarı sert hortum makaralı ve yangın tüpü bölmeli elektrostatik dolap.',
      specs: ['Sıva üstü ve sıva altı montaj seçenekleri', '20m / 30m yüksek basınca dayanıklı hortum', 'Korozyona dirençli RAL 3000 kırmızı boya'],
    },
    {
      sku: 'FG-YNG-04',
      category: 'yangin-guvenligi',
      title: 'Yangın Algılama ve İhbar Sistemleri',
      img: 'assets/img/yng-algilama.jpg',
      desc: 'Adresli ve konvansiyonel yangın alarm kontrol panelleri, duman/ısı dedektörleri, buton ve sirenler.',
      specs: ['Erken yangın algılama ve hızlı sesli/ışıklı uyarı', 'Projenize uygun keşif, montaj ve devreye alma', 'Merkezi kontrol ve periyodik bakım desteği'],
    },
    {
      sku: 'FG-YNG-05',
      category: 'yangin-guvenligi',
      title: 'Sprinkler Çeşitleri',
      img: 'assets/img/yng-sprinkler.jpg',
      desc: 'Standart (Upright), sarkık (Pendent), gizli, gömme, yatay duvar, ESFR ve kuru tip sprinkler çözümleri.',
      specs: ['UL / FM onaylı endüstriyel ve ticari modeller', 'Depo, AVM, otel ve üretim tesisleri için uygun', 'Yüksek debili ESFR ve özel tavan uygulamaları'],
    },
    {
      sku: 'FG-YNG-06',
      category: 'yangin-guvenligi',
      title: 'Yangın Vanaları & Kontrol Grupları',
      img: 'assets/img/yng-vanalar.jpg',
      desc: 'Sürgülü, kelebek, çekvalf, basınç düşürücü, ıslak/kuru alarm ve deluge yangın vanası çözümleri.',
      specs: ['İzleme anahtarlı (OS&Y) ve grooved bağlantı', 'Yüksek çalışma basıncına dayanıklı döküm gövde', 'Yangın mekanik tesisat projelerine tam uyum'],
    },
    {
      sku: 'FG-YNG-07',
      category: 'yangin-guvenligi',
      title: 'Yangın Hidrantları & Aksesuarları',
      img: 'assets/img/yng-hidrant.jpg',
      desc: 'Yerüstü ve yeraltı tip yangın hidrantları, hidrant dolapları, lans, rekor ve dağıtıcı ekipmanları.',
      specs: ['Donmaya karşı otomatik tahliyeli yerüstü hidrant', 'Donanımlı dış saha hidrant dolapları', 'TSE uyumlu vana, hortum ve yüksek basınç lansları'],
    },
    {
      sku: 'FG-YNG-08',
      category: 'yangin-guvenligi',
      title: 'Sertifikalı Yangın Kapıları (EN 1634-1)',
      img: 'assets/img/yng-kapilar.jpg',
      desc: '30 / 60 / 90 / 120 dakika yangına dayanıklı, panik barlı ve duman sızdırmaz acil çıkış kapıları.',
      specs: ['EN 1634-1 sertifikalı tek ve çift kanat modeller', 'Isı ve duman sızdırmaz intumescent conta', 'Projelendirme, ölçü alımı ve profesyonel montaj'],
    },
    {
      sku: 'FG-YNG-09',
      category: 'yangin-guvenligi',
      title: 'Yangın Pompası Sistemleri',
      img: 'assets/img/yng-pompa.jpg',
      desc: 'Elektrikli, dizel ve jokey pompalardan oluşan, kontrol panolu komple yangın hidrofor setleri.',
      specs: ['NFPA 20 ve ilgili yangın yönetmeliklerine uygun', 'Otomatik devreye giren dizel yedekleme opsiyonu', 'Kurulum, test ve devreye alma hizmeti'],
    },

    // KAMERA & GÜVENLİK SİSTEMLERİ
    {
      sku: 'FG-KAM-01',
      category: 'kamera-sistemleri',
      title: 'Kurumsal Güvenlik Kamera Sistemleri',
      img: 'assets/img/kam-sistemler.jpg',
      desc: 'Dome, Bullet, PTZ ve panoramik kameralar ile NVR/DVR kayıt ve merkezi izleme çözümleri.',
      specs: ['7/24 kesintisiz HD/4K kayıt ve gece görüşü', 'Ücretsiz saha keşfi, projelendirme ve montaj', 'Fabrika, depo, ofis ve site güvenlik altyapısı'],
    },
    {
      sku: 'FG-KAM-02',
      category: 'kamera-sistemleri',
      title: 'Akıllı Mobil İzleme & Dış Mekan Kameralar',
      img: 'assets/img/kam-mobil-izleme.jpg',
      desc: 'Telefon ve tabletten anlık canlı izleme, hareket algılama bildirimi ve IP67 dış mekan dayanımı.',
      specs: ['iOS ve Android üzerinden 7/24 uzaktan erişim', 'Akıllı hareket algılama ve anlık bildirim', 'Zorlu hava koşullarına dayanıklı dış mekan gövde'],
    },
  ];

  /* ---------- 3. CATALOG RENDERING, FILTERING & TURKISH SEARCH ---------- */
  const productGrid = document.getElementById('productGrid');
  const catalogMeta = document.getElementById('catalogMeta');
  const filterTabs = document.querySelectorAll('#filterTabs .filter-tab');
  const searchInput = document.getElementById('catalogSearchInput');

  const PAGE_SCOPES = {
    workwear: ['is-elbiseleri', 'medikal', 'is-guvenligi'],
    'yangin-guvenligi': ['yangin-guvenligi'],
    'kamera-sistemleri': ['kamera-sistemleri'],
    all: ['is-elbiseleri', 'medikal', 'is-guvenligi', 'yangin-guvenligi', 'kamera-sistemleri'],
  };

  const pageScope = productGrid ? (productGrid.dataset.scope || 'all') : 'all';
  const allowedCategories = PAGE_SCOPES[pageScope] || PAGE_SCOPES.all;

  let activeCategory = 'all';
  let searchQuery = '';

  function normalizeTr(str) {
    return (str || '')
      .toLocaleLowerCase('tr-TR')
      .replace(/ı/g, 'i')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c');
  }

  function renderProducts() {
    if (!productGrid) return;
    const q = normalizeTr(searchQuery.trim());
    const filtered = PRODUCTS.filter((p) => {
      if (!allowedCategories.includes(p.category)) return false;
      const catOk = activeCategory === 'all' || p.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      const haystack = normalizeTr(`${p.title} ${p.sku} ${p.desc} ${CATEGORY_LABELS[p.category]} ${p.specs.join(' ')}`);
      return haystack.includes(q);
    });

    if (catalogMeta) {
      const scopeLabel =
        pageScope === 'workwear'
          ? 'İş Elbiseleri, Medikal & KKD'
          : pageScope === 'yangin-guvenligi'
            ? 'Yangın Güvenliği'
            : pageScope === 'kamera-sistemleri'
              ? 'Kamera Sistemleri'
              : 'Tüm Kategoriler';
      const catText = activeCategory === 'all' ? scopeLabel : CATEGORY_LABELS[activeCategory];
      catalogMeta.textContent = `${catText} • ${filtered.length} ürün gösteriliyor`;
    }

    if (filtered.length === 0) {
      productGrid.innerHTML = `
        <div class="catalog-empty">
          <p style="margin:0 0 0.75rem; font-weight:600;">Aramanızla eşleşen ürün bulunamadı.</p>
          <button class="btn btn--outline-light btn--sm" type="button" id="resetCatalogBtn">Filtreleri Temizle</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetCatalogBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeCategory = 'all';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          updateFilterUI();
          renderProducts();
        });
      }
      return;
    }

    productGrid.innerHTML = filtered
      .map((p) => {
        const isFire = p.category === 'yangin-guvenligi';
        const mediaClass = p.lightBg
          ? 'product-card__media product-card__media--light product-card__media--contain'
          : 'product-card__media';
        return `
          <article class="product-card" data-sku="${p.sku}" tabindex="0" role="button" aria-label="${p.title} detaylarını incele">
            <div class="${mediaClass}">
              <img src="${p.img}" alt="${p.title}" loading="lazy" />
            </div>
            <div class="product-card__body">
              <span class="product-card__cat ${isFire ? 'product-card__cat--fire' : ''}">${CATEGORY_LABELS[p.category]}</span>
              <h3 class="product-card__title">${p.title}</h3>
              <p class="product-card__desc">${p.desc}</p>
              <div class="product-card__footer">
                <span>Detayları Gör</span>
                <span class="product-card__cta">Teklif Al →</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function updateFilterUI() {
    filterTabs.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.category === activeCategory);
    });
  }

  filterTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      updateFilterUI();
      renderProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Jump from Hero Mosaic, Sector Cards, or Footer links straight to filtered catalog
  document.querySelectorAll('[data-jump-category]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      activeCategory = el.dataset.jumpCategory;
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      updateFilterUI();
      renderProducts();
      const target = document.getElementById('urun-katalogu');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------- 4. PRODUCT DETAIL MODAL ---------- */
  const modal = document.getElementById('productModal');
  const modalClose = document.getElementById('modalClose');
  const modalMediaWrap = document.getElementById('modalMediaWrap');
  const modalImg = document.getElementById('modalImg');
  const modalCat = document.getElementById('modalCat');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalWhatsappBtn = document.getElementById('modalWhatsappBtn');

  function openProductModal(sku) {
    const product = PRODUCTS.find((p) => p.sku === sku);
    if (!product || !modal) return;

    modalMediaWrap.style.backgroundColor = product.lightBg ? '#ffffff' : '#080c14';
    modalImg.src = product.img;
    modalImg.alt = product.title;
    modalCat.textContent = CATEGORY_LABELS[product.category];
    modalCat.className = `product-card__cat ${product.category === 'yangin-guvenligi' ? 'product-card__cat--fire' : ''}`;
    modalTitle.textContent = product.title;
    modalDesc.textContent = product.desc;
    modalSpecs.innerHTML = product.specs.map((s) => `<li>${s}</li>`).join('');

    const waText = encodeURIComponent(
      `Merhaba, Fadiloğlu Grup web sitesinden "${product.title}" ürünü hakkında fiyat teklifi almak istiyorum.`
    );
    modalWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProductModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (productGrid) {
    productGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      if (card) openProductModal(card.dataset.sku);
    });

    productGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.product-card');
        if (card) {
          e.preventDefault();
          openProductModal(card.dataset.sku);
        }
      }
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeProductModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProductModal();
    });
  }

  /* ---------- 5. HİZMETLERİMİZ DROPDOWN MENU (DESKTOP & MOBILE) ---------- */
  const dropdowns = document.querySelectorAll('.nav-dropdown');
  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector('.nav-dropdown__trigger');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dd.classList.contains('is-open');
      dropdowns.forEach((other) => {
        other.classList.remove('is-open');
        const t = other.querySelector('.nav-dropdown__trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      dd.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
      dropdowns.forEach((dd) => {
        dd.classList.remove('is-open');
        const t = dd.querySelector('.nav-dropdown__trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) closeProductModal();
      dropdowns.forEach((dd) => {
        dd.classList.remove('is-open');
        const t = dd.querySelector('.nav-dropdown__trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  /* ---------- 6. CORPORATE QUOTE FORM -> WHATSAPP & EMAIL ---------- */
  const quoteForm = document.getElementById('quoteForm');
  const formFeedback = document.getElementById('formFeedback');
  const sendEmailQuoteBtn = document.getElementById('sendEmailQuoteBtn');
  const CONTACT_EMAIL = 'info@fadiloglugrup.com';

  function collectQuoteData() {
    const name = document.getElementById('fName').value.trim();
    const company = document.getElementById('fCompany').value.trim();
    const phone = document.getElementById('fPhone').value.trim();
    const category = document.getElementById('fCategory').value;
    const message = document.getElementById('fMessage').value.trim();

    if (!name || !phone || !message) {
      formFeedback.textContent = 'Lütfen Ad Soyad, Telefon ve Talep Detayları alanlarını eksiksiz doldurun.';
      formFeedback.classList.add('is-visible');
      return null;
    }

    const lines = [
      'Merhaba Fadiloğlu Grup, web sitenizden kurumsal teklif talebi gönderiyorum:',
      `• Ad Soyad: ${name}`,
      company ? `• Firma: ${company}` : null,
      `• Telefon: ${phone}`,
      `• İlgilenilen Alan: ${category}`,
      `• Detay: ${message}`,
    ].filter(Boolean);

    return { name, company, phone, category, message, body: lines.join('\n') };
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = collectQuoteData();
      if (!data) return;

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.body)}`;
      formFeedback.innerHTML = `Talebiniz hazırlandı. WhatsApp penceresi açılmazsa <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:600;">buraya tıklayarak</a> doğrudan gönderebilirsiniz.`;
      formFeedback.classList.add('is-visible');
      window.open(waUrl, '_blank', 'noopener');
    });
  }

  if (sendEmailQuoteBtn) {
    sendEmailQuoteBtn.addEventListener('click', () => {
      const data = collectQuoteData();
      if (!data) return;

      const subject = `Kurumsal Teklif Talebi — ${data.category}${data.company ? ` (${data.company})` : ''}`;
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(data.body)}`;
      formFeedback.innerHTML = `E-posta taslağınız <strong>${CONTACT_EMAIL}</strong> için hazırlandı. E-posta uygulamanız açılmazsa <a href="${mailtoUrl}" style="text-decoration:underline;font-weight:600;">buraya tıklayarak</a> gönderebilirsiniz.`;
      formFeedback.classList.add('is-visible');
      window.location.href = mailtoUrl;
    });
  }

  // Initial render
  renderProducts();
})();
