import type { Lang } from './translations';

export const privacyHref = (lang: Lang) => (lang === 'en' ? '/en/privacy' : '/kvkk');

type Block = string | string[] | { head: string[]; rows: string[][] };
type Privacy = { metaTitle: string; metaDescription: string; title: string; titleEm: string; updated: string; intro: string; sections: { title: string; body: Block[] }[] };

/** Aydınlatma metni. Sitenin gerçekten topladığı bilgileri ve kullandığı hizmetleri anlatır: forma yeni bir alan eklenir ya da
 *  hizmet sağlayıcı değişirse bu metin de güncellenir. Başka şirketin metni kopyalanmaz (KVKK 2026/347 sayılı İlke Kararı). */
export const privacy: Record<Lang, Privacy> = {
  tr: {
    metaTitle: 'KVKK Aydınlatma Metni',
    metaDescription: 'Unex Gıda web sitesindeki formlarda verdiğiniz kişisel verilerin neden işlendiği, kimlerle paylaşıldığı ve haklarınız.',
    title: 'Aydınlatma',
    titleEm: 'Metni',
    updated: 'Son güncelleme: 28 Aralık 2026',
    intro: 'Bu metin, web sitemizdeki formları dolduran ve sitemizi ziyaret eden kişilerin bilgilerini neden ve nasıl kullandığımızı açıklar. 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (Kanun) 10’uncu maddesine göre hazırlanmıştır.',
    sections: [
      { title: 'Veri sorumlusu', body: [
        'Kişisel verilerinizden sorumlu olan şirket Unex Gıda San. ve Tic. Ltd. Şti.’dir.',
        ['Adres: İstiklal Mahallesi Cemal Ünlü Saraç Caddesi No:20, 59200 Süleymanpaşa / Tekirdağ', 'E-posta: info@unex.com.tr', 'KEP: unexgida@hs06.kep.tr', 'Telefon: +90 282 440 08 70'],
      ] },
      { title: 'Hangi bilgileri, neden işliyoruz', body: [
        { head: ['Nerede', 'Bilgiler', 'Amaç', 'Hukuki sebep (Kanun m. 5/2)'], rows: [
          ['Mesaj formu', 'Ad soyad, e-posta, verirseniz telefon, konu ve mesajınız', 'Sorunuzu yanıtlamak, ürün, ihracat ve iş ortaklığı taleplerinizi değerlendirmek', 'Sözleşmenin kurulmasıyla doğrudan ilgili olması (c); talepleri yanıtlamaya yönelik meşru menfaatimiz (f)'],
          ['Görüşme talebi', 'Ad soyad, firma, ülke, e-posta, telefon, görüşme dili, konu, açıklama, seçtiğiniz yöntem ve zaman', 'Görüşmeyi planlamak ve sizinle kesinleştirmek', 'Sözleşmenin kurulmasıyla doğrudan ilgili olması (c); iş görüşmelerini yürütmeye yönelik meşru menfaatimiz (f)'],
          ['Geri bildirim formu', 'Bildirim sahibi türü, konu, bölüm, ad soyad, e-posta, verirseniz telefon ve mesajınız', 'Öneri, talep ve şikâyetleri sonuçlandırmak, etik ihlal bildirimlerini incelemek', 'Bir hakkın tesisi, kullanılması veya korunması (e); hizmetimizi iyileştirmeye yönelik meşru menfaatimiz (f)'],
          ['Unex’te Kariyer', 'Ad, soyad, telefon, e-posta ve eklerseniz CV’nizdeki bilgiler', 'İş başvurunuzu değerlendirmek ve size dönüş yapmak', 'İş sözleşmesinin kurulmasıyla doğrudan ilgili olması (c)'],
          ['Site ziyareti', 'IP adresi, tarayıcı bilgisi ve erişim zamanı', 'Siteyi çalıştırmak, güvenliğini sağlamak ve formların kötüye kullanılmasını önlemek', 'Site güvenliğini sağlamaya yönelik meşru menfaatimiz (f)'],
        ] },
        'Formlarda sağlık, din, sendika üyeliği gibi özel nitelikli kişisel veri istemiyoruz. Lütfen mesajınıza ve CV’nize bu tür bilgileri eklemeyin.',
        'Fiyat teklifi formu yanıtlarınızı kaydetmez; hazırladığı mesajı WhatsApp’ta açar. Mesajı gönderirseniz WhatsApp’ın kendi koşulları da geçerli olur.',
      ] },
      { title: 'Bilgileri nasıl topluyoruz', body: ['Bilgileri, formları doldurduğunuzda sizden elektronik ortamda alırız. Site ziyaretine ait teknik kayıtlar, sayfalar açılırken otomatik olarak oluşur.'] },
      { title: 'Kimlerle paylaşıyoruz', body: [
        'Bilgilerinizi satmayız ve reklam amacıyla kimseye vermeyiz. Yalnızca şu durumlarda paylaşırız:',
        [
          'Netlify (ABD): Sitemizin barındırıldığı ve form gönderimlerinin iletildiği hizmet.',
          'Supabase (sunucuları Güney Kore’de): Form kayıtlarının ve CV’lerin saklandığı veritabanı hizmeti.',
          'E-posta hizmet sağlayıcımız: Form bildirimlerinin ilgili departmana ulaşması için.',
          'OpenStreetMap: İletişim sayfasındaki harita yüklenirken IP adresiniz bu hizmete iletilir.',
          'Yetkili kamu kurumları: Yalnızca mevzuatın zorunlu kıldığı hâllerde.',
        ],
        'Netlify ve Supabase’in sunucuları yurt dışındadır. Bu nedenle formlarda verdiğiniz bilgiler yurt dışına aktarılır. Bu aktarımda Kanun’un 9’uncu maddesindeki şartlar uygulanır.',
      ] },
      { title: 'Ne kadar süre saklıyoruz', body: ['Bilgilerinizi, yukarıdaki amaç için gerekli olduğu ve mevzuatın öngördüğü süre boyunca saklarız. Süre dolduğunda siler, yok eder veya anonim hâle getiririz. Daha önce silinmesini isterseniz bize başvurabilirsiniz.'] },
      { title: 'Çerezler', body: ['Sitemizde reklam, analiz veya izleme amaçlı çerez kullanmıyoruz.'] },
      { title: 'Haklarınız ve başvuru', body: [
        'Kanun’un 11’inci maddesindeki haklarınızı kullanmak için bize şu yollarla başvurabilirsiniz:',
        ['Yazılı olarak, yukarıdaki adresimize', 'Kayıtlı elektronik posta (KEP) ile unexgida@hs06.kep.tr adresine', 'Bize daha önce bildirdiğiniz ve kayıtlarımızda bulunan e-posta adresinizden info@unex.com.tr adresine'],
        'Başvurunuzda adınızı, soyadınızı, T.C. kimlik numaranızı (yabancıysanız uyruğunuzu ve pasaport ya da varsa kimlik numaranızı), adresinizi ve talebinizin konusunu belirtin; yazılı başvuruyu imzalayın. Başvurunuzu en geç otuz gün içinde sonuçlandırırız.',
      ] },
    ],
  },
  en: {
    metaTitle: 'Privacy Notice',
    metaDescription: 'Why Unex Gıda processes the personal data you provide on this website, who it is shared with, and your rights.',
    title: 'Privacy',
    titleEm: 'Notice',
    updated: 'Last updated: 28 December 2026',
    intro: 'This notice explains why and how we use the information of people who fill in the forms on our website or visit it. It has been prepared under Article 10 of the Turkish Personal Data Protection Law No. 6698 (the Law). If the Turkish and English texts differ, the Turkish text applies.',
    sections: [
      { title: 'Data controller', body: [
        'The company responsible for your personal data is Unex Gıda San. ve Tic. Ltd. Şti.',
        ['Address: İstiklal Mahallesi Cemal Ünlü Saraç Caddesi No:20, 59200 Süleymanpaşa / Tekirdağ, Türkiye', 'Email: info@unex.com.tr', 'Registered email (KEP): unexgida@hs06.kep.tr', 'Phone: +90 282 440 08 70'],
      ] },
      { title: 'What we process and why', body: [
        { head: ['Where', 'Information', 'Purpose', 'Legal basis (Law, Art. 5/2)'], rows: [
          ['Message form', 'Full name, email, phone if you provide it, subject and your message', 'To answer your question and assess product, export and partnership requests', 'Directly related to concluding a contract (c); our legitimate interest in answering requests (f)'],
          ['Meeting request', 'Full name, company, country, email, phone, meeting language, subject, notes, and the format and time you choose', 'To plan the meeting and confirm it with you', 'Directly related to concluding a contract (c); our legitimate interest in holding business meetings (f)'],
          ['Feedback form', 'Type of sender, topic, department, full name, email, phone if you provide it, and your message', 'To resolve suggestions, requests and complaints, and to examine reports of ethical violations', 'Establishing, exercising or protecting a right (e); our legitimate interest in improving our service (f)'],
          ['Careers at Unex', 'First name, last name, phone, email and, if you attach it, the information in your CV', 'To assess your application and get back to you', 'Directly related to concluding an employment contract (c)'],
          ['Visiting the site', 'IP address, browser information and time of access', 'To run the site, keep it secure and prevent misuse of the forms', 'Our legitimate interest in keeping the site secure (f)'],
        ] },
        'Our forms do not ask for special categories of personal data such as health, religion or union membership. Please do not include such details in your message or CV.',
        'The price quote form does not store your answers; it opens the message it prepares in WhatsApp. If you send the message, WhatsApp’s own terms also apply.',
      ] },
      { title: 'How we collect it', body: ['We receive the information from you electronically when you fill in a form. Technical records of site visits are created automatically as pages load.'] },
      { title: 'Who we share it with', body: [
        'We do not sell your information or give it to anyone for advertising. We share it only in these cases:',
        [
          'Netlify (USA): the service that hosts our website and carries form submissions.',
          'Supabase (servers in South Korea): the database service that stores form records and CVs.',
          'Our email provider: so that form notifications reach the relevant department.',
          'OpenStreetMap: your IP address is passed to this service when the map on the Contact page loads.',
          'Authorised public bodies: only where the law requires it.',
        ],
        'The servers of Netlify and Supabase are outside Türkiye, so the information you provide in the forms is transferred abroad. The conditions in Article 9 of the Law apply to this transfer.',
      ] },
      { title: 'How long we keep it', body: ['We keep your information for as long as the purpose above requires and for the periods set by law. After that we delete, destroy or anonymise it. You can contact us if you want it deleted sooner.'] },
      { title: 'Cookies', body: ['We do not use cookies for advertising, analytics or tracking on our website.'] },
      { title: 'Your rights and how to apply', body: [
        'To exercise your rights under Article 11 of the Law, you can apply to us:',
        ['In writing, to the address above', 'By registered email (KEP), to unexgida@hs06.kep.tr', 'From the email address you have previously given us and that is in our records, to info@unex.com.tr'],
        'Please state your first and last name, your Turkish ID number (or, if you are a foreign national, your nationality and passport or ID number), your address and the subject of your request, and sign written applications. We will conclude your application within thirty days at the latest.',
      ] },
    ],
  },
};
