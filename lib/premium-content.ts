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
      { key: 'products', title: 'Ürünlerimiz', text: 'Altı un ve teknik değerleri', icon: '/premium/gv-06-uretim.svg' },
      { key: 'quality', title: 'Kalitemiz', text: 'Laboratuvar ve kalite süreçleri', icon: '/premium/gv-07-kalite.svg' },
      { key: 'export', title: 'İhracat', text: 'Uluslararası tedarik', icon: '/premium/gv-08-lojistik.svg' },
      { key: 'meeting', title: 'Görüşme Planla', text: 'Ticari görüşme talebi', icon: '/premium/gv-09-gorusme.svg' },
    ],
    products: { eyebrow: 'ÜRÜNLERİMİZ' },
    production: { eyebrow: 'ÜRETİM', photoAlt: 'Unex Gıda değirmen salonu — öğütme valsleri' },
    quality: { eyebrow: 'KALİTE', cta: 'Kalitemizi İnceleyin', photoAlt: 'Unex Gıda kalite kontrol laboratuvarı' },
    export: { eyebrow: 'DÜNYA PAZARLARI', cta: 'İhracat', mapAlt: 'Unex Gıda ihracat haritası' },
    cta: { meeting: 'Görüşme Planla', contact: 'Bize Ulaşın' },
    meeting: {
      metaTitle: 'Görüşme Planla',
      metaDescription:
        'Unex Gıda ile ürün, ihracat veya fabrika ziyareti konularında görüşme talebinizi iletin.',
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
      { key: 'products', title: 'Our Products', text: 'Six flours and their specifications', icon: '/premium/gv-06-uretim.svg' },
      { key: 'quality', title: 'Quality', text: 'Laboratory and quality processes', icon: '/premium/gv-07-kalite.svg' },
      { key: 'export', title: 'Export', text: 'International supply', icon: '/premium/gv-08-lojistik.svg' },
      { key: 'meeting', title: 'Schedule a Meeting', text: 'Business meeting request', icon: '/premium/gv-09-gorusme.svg' },
    ],
    products: { eyebrow: 'OUR PRODUCTS' },
    production: { eyebrow: 'PRODUCTION', photoAlt: 'Unex Gıda milling hall — roller mills' },
    quality: { eyebrow: 'QUALITY', cta: 'Explore Our Quality', photoAlt: 'Unex Gıda quality control laboratory' },
    export: { eyebrow: 'WORLD MARKETS', cta: 'Export', mapAlt: 'Unex Gıda export map' },
    cta: { meeting: 'Schedule a Meeting', contact: 'Contact Us' },
    meeting: {
      metaTitle: 'Schedule a Meeting',
      metaDescription:
        'Send Unex Gıda your meeting request about products, export or a factory visit.',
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
