import type { Lang } from './translations';

// Kaynak: Unex Gıda'nın kendi politika metni (25.12.2026). Resmî metindir, kısaltılmaz.
// İngilizcesi bu metnin çevirisidir.
export const qualityPolicy: Record<Lang, { title: string; accent: string; intro: string; items: string[]; closing: string }> = {
  tr: {
    title: 'Kalite, Gıda Güvenliği,', accent: 'Çevre ve Helal Politikamız',
    intro: 'UNEX GIDA SAN. TİC. LTD. ŞTİ. olarak firmamızda uygulanmakta olan ISO 9001 Kalite Yönetim Sistemi, ISO 22000, ISO 14001, ISO 10002 ve Helal Gıda gereklilikleri doğrultusunda; buğday unu üretimi, depolanması ve sevkiyatı ile ilgili tüm süreçlerin etkinliğini, sürekliliğini ve iyileştirilmesini esas alarak sektörümüzde lider bir firma olma hedefiyle:',
    items: [
      'Müşteri memnuniyetini en üst seviyede tutmak için müşteri odaklı çalışmayı; tüketici beklentilerini tam ve zamanında karşılayarak güvenilir bir firma olmayı,',
      'Sektörümüzde her zaman öncü kuruluş olmak adına sektördeki yenilikleri müşterilerimize yansıtmayı,',
      'Müşterilerimizden gelen her türlü geri bildirim, talep ve şikâyeti ulaşılabilir, şeffaf, objektif ve gizlilik esaslarına uygun şekilde değerlendirmeyi,',
      'Üretim süreçlerimizi bağımsız ve yetkili Helal belgelendirme kuruluşlarının kurallarına uygun, şeffaf ve izlenebilir şekilde yürütmeyi,',
      'Hammaddeden teslimata kadar tüm kalite ve gıda zinciri proses aşamalarında ilgili ulusal ve uluslararası güncel mevzuata, tebliğ ve kanunlara, kalite ve gıda güvenliği standartlarına, Helal üretim koşullarına ve sağlık kurallarına uygun ürün üretmeyi; süreçlerin ve ürün güvenliğinin sürdürülebilirliğini sağlamayı,',
      'Kaliteyi ve hizmeti kalıcı kılmayı, sürekli iyileştirme ile yenilikçi bir firma olmayı ve risk bazlı proses yaklaşımını benimseyerek risk değerlendirmelerine göre gerekli önlemleri almayı,',
      'İyi Üretim Uygulamaları ve İyi Hijyen Uygulamaları şartlarını sağlamayı,',
      'Teknolojik yenilikleri sürekli takip ederek gıda güvenliği ve diğer yönetim sistemleri ile işletme uygunluk seviyesini artırmayı,',
      'Çalışanlarımızın yetkinliklerini düzenli eğitimlerle artırarak kalite bilincini kurum kültürünün bir parçası hâline getirmeyi,',
      'Sürdürülebilir bir gelecek için faaliyetlerimizden kaynaklanan olumsuz etkileri ve kirliliği önlemek, çevreyi korumak ve çevre performansımızı artırmak için yaşam döngüsü perspektifi ile tüm süreçleri değerlendirmeyi,',
    ],
    closing: 'Belirlemiş olduğumuz bu politika maddelerini uygulamayı, organizasyonun her kademesinde anlaşılmasını sağlamayı, etkinliğini periyodik olarak (ithalat ve ihracat süreçleri dâhil) gözden geçirmeyi, gerekli kaynakları sağlamayı ve gıda güvenliği ile kalite kültürünü sürekli iyileştirmeyi taahhüt ederiz.',
  },
  en: {
    title: 'Our Quality, Food Safety,', accent: 'Environmental and Halal Policy',
    intro: 'As UNEX GIDA SAN. TİC. LTD. ŞTİ., we work in line with the ISO 9001 Quality Management System, ISO 22000, ISO 14001, ISO 10002 and Halal Food requirements applied in our company. Based on the effectiveness, continuity and improvement of all processes related to the production, storage and shipment of wheat flour, and with the goal of being a leading company in our sector, we undertake:',
    items: [
      'To work with a customer focus in order to keep customer satisfaction at the highest level, and to be a reliable company that meets consumer expectations fully and on time,',
      'To bring innovations in our sector to our customers in order to remain a pioneering organization,',
      'To evaluate all feedback, requests and complaints from our customers in an accessible, transparent and objective manner and in line with confidentiality principles,',
      'To carry out our production processes transparently and traceably, in accordance with the rules of independent and authorized Halal certification bodies,',
      'To manufacture products that comply with current national and international legislation, communiqués and laws, quality and food safety standards, Halal production conditions and health rules at every stage of the quality and food chain, from raw material to delivery, and to ensure the sustainability of processes and product safety,',
      'To make quality and service lasting, to be an innovative company through continuous improvement, and to adopt a risk-based process approach, taking the necessary measures according to risk assessments,',
      'To meet the requirements of Good Manufacturing Practices and Good Hygiene Practices,',
      'To follow technological innovations continuously and raise the level of compliance of our operations with food safety and other management systems,',
      'To develop the competence of our employees through regular training and make quality awareness part of our corporate culture,',
      'To evaluate all processes from a life cycle perspective in order to prevent pollution and the negative effects of our activities, protect the environment and improve our environmental performance for a sustainable future.',
    ],
    closing: 'We are committed to implementing these policy principles, ensuring that they are understood at every level of the organization, reviewing their effectiveness periodically (including import and export processes), providing the necessary resources and continuously improving our food safety and quality culture.',
  },
};
