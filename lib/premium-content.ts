import type { Lang } from './translations';

/**
 * GÖREV 008/F — Tasarım 2 (premium ana sayfa) için YENİ arayüz metinleri.
 *
 * Kurallar:
 * - Onaylı kurumsal metinler (hero başlığı, hakkımızda, kalite, ihracat,
 *   "Birlikte Büyüyoruz" vb.) burada YENİDEN YAZILMAZ; `translations.ts`
 *   içindeki mevcut kayıtlar kullanılır.
 * - Buradaki metinler yalnızca gezinme ve yönlendirme etiketleridir
 *   (kapasite, sertifika, teknoloji gibi doğrulanmamış iddia içermez — UK-07).
 * - Görüşme planlama sayfası gerçek rezervasyon OLUŞTURMAZ; talep, ekip
 *   tarafından değerlendirilir (sağlayıcı entegrasyonu ayrı görevdir).
 */
export const premiumContent = {
  tr: {
    nav: {
      meeting: 'Görüşme Planla',
      meetingAria: 'Görüşme planlama sayfasına git',
    },
    hero: {
      eyebrow: 'BUĞDAYDAN DÜNYAYA',
      meetingCta: 'Görüşme Planla',
      videoLabel: 'Unex Gıda üretim tesisinin havadan görünümü',
    },
    strip: [
      { key: 'products', title: 'Ürünlerimiz', text: 'Un çeşitleri ve teknik özellikler', icon: '/media/anasayfa/ikon-urunler.svg' },
      { key: 'quality', title: 'Üretim ve Kalite', text: 'Üretim süreçleri ve sertifikalar', icon: '/media/anasayfa/ikon-kalite.svg' },
      { key: 'export', title: 'İhracat', text: 'İhracat ve sevkiyat süreçleri', icon: '/media/anasayfa/ikon-ihracat.svg' },
      { key: 'meeting', title: 'Görüşme Planla', text: 'Satış ekibimizle görüşün', icon: '/media/anasayfa/ikon-gorusme.svg' },
    ],
    products: { eyebrow: 'ÜRÜNLERİMİZ' },
    production: {
      eyebrow: 'ENDÜSTRİYEL ALTYAPI',
      // Kullanıcının metni (27.12.2026); aynen kullanılır.
      title: 'Üretim',
      titleEm: 'Gücümüz',
      text: 'Tekirdağ’daki tesisimizde buğdayın temizlenmesinden öğütülmesine, elemeden paketlemeye kadar üretim süreçlerimizi otomasyon sistemleriyle destekliyoruz. Günlük 700\u00a0ton üretim kapasitemizle farklı pazarlardaki iş ortaklarımızın tedarik ihtiyaçlarını karşılıyoruz.',
      cta: 'Üretimimizi keşfedin',
      photoAlt: 'Unex Gıda değirmen salonu — öğütme valsleri',
    },
    quality: { eyebrow: 'KALİTE', cta: 'Kalite politikamızı inceleyin', photoAlt: 'Unex Gıda kalite kontrol laboratuvarı' },
    export: { eyebrow: 'DÜNYA PAZARLARI', cta: 'İhracat', mapAlt: 'Unex Gıda ihracat haritası' },
    meeting: {
      metaTitle: 'Görüşme Planla',
      metaDescription:
          'Unex Gıda ile çevrim içi, telefonla ya da fabrikada görüşme talep edin: konuyu, yöntemi ve size uygun zamanı seçin.',
      eyebrow: 'GÖRÜŞME PLANLA',
      title: 'Birlikte',
      titleEm: 'konuşalım.',
      text: 'Görüşme konunuzu seçin, talebinizi iletin; ekibimiz uygun zamanı sizinle birlikte belirlesin.',
      notice:
        'Bu sayfa çevrim içi rezervasyon oluşturmaz. İlettiğiniz talep ekibimiz tarafından değerlendirilir ve görüşme zamanı sizinle birlikte kararlaştırılır.',
      topicsEyebrow: 'GÖRÜŞME KONULARI',
      topicsTitle: 'Hangi konuda',
      topicsTitleEm: 'görüşmek istersiniz?',
      topics: [
        { title: 'Ürün ve teknik bilgi', text: 'Ürünlerimiz ve teknik değerleri hakkında bilgi alın.' },
        { title: 'İhracat ve ticari iş birliği', text: 'Uluslararası tedarik ve ticari ortaklık görüşmeleri.' },
        { title: 'Fabrika ziyareti talebi', text: 'Tesisimizi ziyaret etmek için talebinizi iletin; uygunluk ekibimizce değerlendirilir.' },
        { title: 'Diğer kurumsal konular', text: 'Yukarıdakilerin dışında kalan kurumsal talepleriniz.' },
      ],
      channelsEyebrow: 'TALEBİNİZİ İLETİN',
      channelsTitle: 'Size en uygun',
      channelsTitleEm: 'kanalı seçin.',
      message: 'Mesaj Formu',
      messageText: 'Görüşme konunuzu ve size uygun zaman aralığını yazın.',
      whatsapp: 'WhatsApp',
      whatsappText: 'Görüşme talebinizi WhatsApp üzerinden iletin.',
      phone: 'Telefon',
      quote: 'Fiyat teklifi mi istiyorsunuz?',
      quoteText: 'Fiyat teklifi için sağ üstteki “Fiyat Teklifi Al” düğmesini kullanabilirsiniz.',
    },
  },
  en: {
    nav: {
      meeting: 'Schedule a Meeting',
      meetingAria: 'Go to the meeting scheduling page',
    },
    hero: {
      eyebrow: 'FROM WHEAT TO THE WORLD',
      meetingCta: 'Schedule a Meeting',
      videoLabel: 'Aerial view of the Unex Gıda production facility',
    },
    strip: [
      { key: 'products', title: 'Our Products', text: 'Flour types and specifications', icon: '/media/anasayfa/ikon-urunler.svg' },
      { key: 'quality', title: 'Production and Quality', text: 'Processes and certifications', icon: '/media/anasayfa/ikon-kalite.svg' },
      { key: 'export', title: 'Export', text: 'Export and shipping process', icon: '/media/anasayfa/ikon-ihracat.svg' },
      { key: 'meeting', title: 'Schedule a Meeting', text: 'Speak with our sales team', icon: '/media/anasayfa/ikon-gorusme.svg' },
    ],
    products: { eyebrow: 'OUR PRODUCTS' },
    production: {
      eyebrow: 'INDUSTRIAL INFRASTRUCTURE',
      title: 'Our Production',
      titleEm: 'Capabilities',
      text: 'At our mill in Tekirdağ, automation systems support our production processes, from wheat cleaning and milling to sifting and packaging. With a production capacity of 700\u00a0metric tons per day, we meet the supply needs of our business partners in different markets.',
      cta: 'Explore our production',
      photoAlt: 'Unex Gıda milling hall — roller mills',
    },
    quality: { eyebrow: 'QUALITY', cta: 'Explore our quality policy', photoAlt: 'Unex Gıda quality control laboratory' },
    export: { eyebrow: 'GLOBAL MARKETS', cta: 'Export', mapAlt: 'Unex Gıda export map' },
    meeting: {
      metaTitle: 'Schedule a Meeting',
      metaDescription:
          'Request an online, phone or on-site meeting with Unex Gıda: choose the topic, the format and a time that suits you.',
      eyebrow: 'SCHEDULE A MEETING',
      title: "Let's",
      titleEm: 'talk.',
      text: 'Choose your topic and send your request; our team will agree on a suitable time with you.',
      notice:
        'This page does not create an online booking. Your request is reviewed by our team and the meeting time is agreed together with you.',
      topicsEyebrow: 'MEETING TOPICS',
      topicsTitle: 'What would you',
      topicsTitleEm: 'like to discuss?',
      topics: [
        { title: 'Products and specifications', text: 'Get information about our products and their specifications.' },
        { title: 'Export and business partnership', text: 'International supply and business partnership meetings.' },
        { title: 'Factory visit request', text: 'Send your request to visit our facility; availability is reviewed by our team.' },
        { title: 'Other corporate topics', text: 'Any other corporate requests.' },
      ],
      channelsEyebrow: 'SEND YOUR REQUEST',
      channelsTitle: 'Choose the channel',
      channelsTitleEm: 'that suits you.',
      message: 'Message Form',
      messageText: 'Tell us your topic and a time window that suits you.',
      whatsapp: 'WhatsApp',
      whatsappText: 'Send your meeting request via WhatsApp.',
      phone: 'Phone',
      quote: 'Looking for a price quote?',
      quoteText: 'Use the “Request a Quote” button at the top right for a price quote.',
    },
  },
} as const satisfies Record<Lang, unknown>;

export const meetingHref = (lang: Lang) => (lang === 'en' ? '/en/schedule-a-meeting' : '/gorusme-planla');
