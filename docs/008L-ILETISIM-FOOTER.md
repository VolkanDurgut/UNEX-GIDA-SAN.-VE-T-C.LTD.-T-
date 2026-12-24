# 008/L — Ana sayfa iletişim ve footer

## Teslim başlangıcı

- GitHub deposu Private. Tarayıcı oturumunda uzak `feat/008-premium-anasayfa` ve yerel HEAD `8dd0ada36ca79e621b61551c88950138ea7c412e` olarak doğrulandı. GitHub `main`, yerel `main` ve yerel `origin/main` `8b8c9753059cec04cdafa37ffdc8f6d15e7e4333` değerini korudu.
- Kullanıcının PowerShell push işlemi uzak dal üzerinden doğrulandı. Netlify dağıtım listesinde bu dala ait yeni bir dağıtım veya önizleme görünmedi. Yayımdaki taslak site açıldı ve Netlify yayımdaki commit olarak `8b8c975` değerini gösterdi.
- ChatGPT GitHub eklentisi Private depoya erişemedi. Netlify'ın Private depodan yeni bir build için kod çekebilmesi açık. Bu görevde yeni build veya deploy başlatılmadı.
- Üç bundle ve bir patch çalışma ağacında izlenmeyen olarak korundu.

## Tasarım

Toru Un ana sayfasında geniş yardımcı iletişim alanı, onu izleyen görüşme çağrısı, koyu footer ile gruplandırılmış navigasyon ve sade telif satırı incelendi. UNEX kapanışı onaylı görüşme bölümünden sonra gelir. Krem zeminde tek bir iletişim başlığı, az sayıda doğrudan işlem ve lacivert footer kullanılır. Fotoğraf, mevcut `public/media/dji0077-1920.webp` gerçek tesis çekimidir. Marka görseli mevcut `public/logo.png` dosyasıdır.

- Kurumsal adres, telefon, e-posta ve WhatsApp TR/EN çevirilerindeki mevcut doğrulanmış verileri kullanır. Yol tarifi, mevcut iletişim haritasındaki tesis koordinatına yönlenir.
- Fiyat teklifi mevcut teklif sihirbazını açar. İletişim formu mevcut `?form=message` girişine gider. Görüşme bağlantısı onaylı planlayıcıya gider. Kayıt veya bildirim altyapısı eklenmedi.
- Yeni footer yalnızca `/` ve `/en` için geçerlidir. Mevcut ürün, kurumsal, katalog, grup şirketi ve sosyal medya bağlantıları korunur. Mevcut footer'da ayrı yasal bağlantı bulunmadığından yeni belge veya yasal hedef eklenmedi.
- Header, Hero, ürün hikâyesi ve vitrini, üretim, kalite, ihracat ve görüşme deneyiminin onayları geçerlidir. ProMail ve ayrı 008/K-3 araştırma kapsamı korunur.

## Doğrulama ve açık işler

TypeScript hata vermedi. ESLint'te mevcut iki yapılandırma uyarısı var. TR/EN bağlantı ve bileşen çıktıları kaynak ve statik render ile incelendi. TR ve EN için ana sayfanın tamamını veya yalnızca kapanışı masaüstü, tablet ve mobil genişlikte gösteren çevrim dışı HTML hazırlandı. Bu önizlemelerde bağlantılar ve form etkileşimleri pasif.

Yerel Next.js bağlantısı bu çalışma ortamında kurulamadığından gerçek tarayıcı etkileşimi, mobil taşma ve Header/Hero çalışma zamanı regresyonu doğrulanamadı. Toru Un masaüstünde doğrudan incelendi. Tarayıcı genişliği mobil ölçüye geçmediğinden referansın mobil görünümü de açık kaldı. Görsel onay bekliyor.

008/M kapsamında production build ve Google Fonts DNS sorunu, kaydırma animasyonu uyarısı, dünya küresi FPS ölçümü, ekran okuyucu ve güncel masaüstü/mobil regresyon kontrolleri açık.

## 008/L-1 son görsel rötuşlar ve nihai onay

İletişimde teklif oku açık altın tonuna alındı. İkincil bağlantıların satır yüksekliği ve ikon hizası ortaklaştırıldı. Yol tarifi düğmesinin iç boşluğu ve ikon dengesi düzenlendi. Ana sayfa footer logosu 76 pikselden 96 piksele çıkarıldı. Kurumsal açıklamanın metni korunarak kullanılabilir genişliği artırıldı. Mobilde marka alanı tam genişlikte, navigasyon iki sütunlu kalır. Kategori başlıkları ve sosyal ikonların görünümü eşitlendi. Unex Lidas bağlantı okunun kontrastı artırıldı.

008/M gerçek tarayıcı kontrol listesine eklendi:

- Başaktan Una bölümünde değirmenin masaüstünde görünür olduğunu doğrula.
- Masaüstü ürün vitrininde altıncı ambalajın aynı yatay sırada kaldığını ve dar genişlikte kaydırmanın çalıştığını doğrula.
- İhracat bölümünde dünya küresinin masaüstü kadrajına sığdığını ve mobilde taşma oluşturmadığını doğrula.

Bu üç gözlem yalnızca çevrim dışı masaüstü çıktısından geldi. Uygulama hatası olarak doğrulanmadı ve ilgili bileşenler değiştirilmedi.

008/M-1 talimatında kullanıcı 008/L ve 008/L-1 iletişim ve footer tasarımlarına nihai görsel onay verdi. Premium ana sayfanın 12 bölümünün görsel onayı tamamlandı. Gerçek tarayıcı doğrulaması, teknik kabul ve yayın onayı ayrı tutulur.

Rötuşların masaüstü ve mobil çıktıları çevrim dışı üretildi. Yeni renkler üzerinden hesaplanan simge kontrastları normal durumda teklif oku 10,3:1, yol tarifi oku 15,4:1, sosyal ikonlar 12,9:1 ve Unex Lidas oku 15,5:1. TR/EN içerikleri ve bağlantı hedefleri korundu. Çalışma ortamında yerel tarayıcı önizlemesi bulunmadığından PNG'ler çalışma zamanı kaydı olarak kullanılmaz.
