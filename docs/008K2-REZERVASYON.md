# UNEX GIDA | 008/K-2 rezervasyon karar dosyası

18 Aralık 2026 · Araştırma ve taslak. Yalnızca [kalıcı tasarım kararı ve K-1 onayı](008K2-KALICI-KARARLAR.md) kesinleşti. Aşağıdaki sağlayıcı, kurallar, süreler ve kabul koşulları onay bekliyor.

## 1. Başlangıç

Doğrulanan klasör `unex-gida-ofis` proje kökü. Dal feat/008-premium-anasayfa. HEAD ed0caad905a333ffdb5c4a6f553c3950d8355f96. Stage boş. Başlangıçta dört izlenen dosyada değişiklik ve 13 izlenmeyen dosya var.

- Değişmiş: components/meeting-info.tsx, components/premium-home.tsx, docs/008I2-008J1-URETIM.md, lib/premium-content.ts.
- İzlenmeyen geliştirmeler: components/export-story.module.css, components/export-story.tsx, components/meeting-planner.tsx, components/meeting.module.css, components/quality-story.module.css, components/quality-story.tsx, docs/008J2-J3-KALITE-IHRACAT.md, lib/globe-land.json, public/media/unex-meeting.jpeg.
- İzlenmeyen arşivler: UNEX_GIDA_008F_feat-premium-anasayfa.bundle, UNEX_GIDA_008G1_header.bundle, UNEX_GIDA_008G2_hero.patch, kurumsal-hover.bundle. Kapsam dışı, korunacak.

K-1 sağlayıcı karşılaştırması kabul edilmiş sohbet raporunda bulundu. Depo belgelerinde ayrı K-1 karşılaştırması bulunmadı. Önceki görsel kabuller yeniden test edilmedi. PremiumHome içinde sabit fabrika görseli, üç hikâye, ürün vitrini, üretim, kalite, ihracat ve görüşme sıralaması mevcut. Önceki çalışmaların bir kısmı henüz Git geçmişinde yok. Yalnızca HEAD ile başka ortama aktarılamaz.

Header, hızlı bağlantılar, ana sayfa ve Footer, lib/premium-content.ts içindeki meetingHref üzerinden /gorusme-planla ve /en/schedule-a-meeting yollarını kullanıyor. İki sayfa da MeetingInfo → MeetingPlanner açıyor. Durum React belleğinde. Altı örnek saat Türkiye zamanına göre seçiliyor, tarayıcıdan alınan değiştirilebilir bölgeye dönüştürülüyor. Özet gönderim yapmıyor. Ayrı mesaj, telefon, WhatsApp bağlantıları mevcut. Prototip açıklama dışındaki yedi alanı zorunlu tutuyor. Gerçek entegrasyonda bu kural yeniden değerlendirilmeli.

lib/supabase.ts yayımlanabilir URL ve anon değişkenleriyle istemci kuruyor. Mevcut web formları mesaj_formu, geri_bildirim_formu ve is_basvuru_cv tablolarına doğrudan yazıyor. CV yüklemesi Storage'a ayrı yapılıyor. Planlayıcıda Supabase bağlantısı yok. Canlı proje, anahtarlar, kişisel veriler ve kurumsal lisanslar incelenmedi.

## 2. Referans gözlemi

Toru Un ana sayfasındaki düğme aynı sayfada Microsoft Bookings çerçevesi açtı. Bir çevrim içi hizmet, 20 dakika, aylık takvim, pasif günler ve ayrı saat listesi görüldü. Görünen örnekte 21 Aralık için sabah ve öğleden sonra yarım saat aralıklı başlangıçlar vardı. İstanbul UTC+3 seçiliydi, bölge seçicisi vardı. Bu gözlem genel çalışma kuralı veya gerçek zamanlı çakışma garantisi sağlamaz.

Ad soyad, e-posta, telefon ve şirket zorunlu işaretliydi. Adres, özel istek, kurumsal e-posta ve ürün ilgisi alanları da vardı. Mobil 390 × 844 görünümde iç panelin sağ tarafı kesildi. Tarih ve saat seçilmedi, bilgi girilmedi, son düğme kullanılmadı. Otomatik onay, bildirim, iptal, yeniden planlama ve arka plandaki kilitleme Toru Un hesabında doğrulanamadı. UNEX kendi sayfa akışını korumalı.

## 3. Sağlayıcı ve bütçe

USD, tek kullanıcı veya belirtilen tek altyapı için liste fiyatı örneği. Vergi, kur, bölgesel teklif, ek kullanıcı, geliştirme, destek ve ek tüketim hariç. Yıllık toplamlar 12 ay üzerinden. Kurumsal abonelikler ve kullanıcı sayıları bilinmiyor. Hiçbir ürün satın alınmadı.

| Seçenek | Başlangıç ve ücretsiz sınır | Aylık esnek | Yıllık ödeme karşılığı | Kurulum / bakım |
|---|---|---|---|---|
| A Microsoft Shared Bookings | Uygun Microsoft 365 lisansı ve açık hizmet varsa ek lisans maliyeti 0 olabilir. Bağımsız sürekli ücretsiz plan varsayılmadı | İş Temel 8,40 | 7/ay, 84/yıl | Hazır sayfa düşük, özel Graph orta |
| B Google Calendar | Kişisel hesapta bir sayfa ücretsiz. Business Starter da tek sayfa ile sınırlı | Business Standard 16,80 | 14/ay, 168/yıl | Hazır sayfa düşük, özel takvim mantığı orta-yüksek |
| C Calendly | Free 0, bir etkinlik türü ve bir bağlı takvim. Dört hizmetin ayrı kuralları için tek tür yetersiz olabilir | Standard esnek fiyatı güncel tabloda teyitsiz | Standard 10/ay, 120/yıl | Hazır sayfa düşük, API orta |
| D Mevcut Supabase | Free kota içinde 0. Hazır rezervasyon hizmeti yok | Pro tabanı 25/ay | 300/yıl aritmetik taban, yıllık indirim varsayılmadı | Özel geliştirme ve sürekli işletim yüksek |

Sıfır lisans maliyeti sıfır proje maliyeti değildir. İlk kurulum bedeli için işçilik ve saat ücreti bilinmiyor. Yıllık toplam bütçe = lisanslar + geliştirme + bakım + bildirim + yedek + izleme. Supabase Pro fiyatı yalnız karşılaştırma içindir.

| Konu | Microsoft | Google | Calendly | Supabase |
|---|---|---|---|---|
| Uyum | Microsoft 365, Exchange/Outlook ve yönetici onayı | Google Workspace/Calendar | Google veya Microsoft hesabına üçüncü taraf erişimi | Mevcut proje korunur, takvim ayrıca bağlanır |
| K-1 tasarımı | Graph üzerinden korunabilir | Hazır ekran sınırlı. FreeBusy ve etkinlik API ile özel akış gerekir | Scheduling API ile özel akış mümkün | Tam kontrol |
| Dil ve zaman | TR örneği görüldü, EN ve yerel saat desteği. Davet dili ayrıca sınanmalı | Yerel zaman, hazır sayfanın iki dil davranışı teyit edilmeli | Yerel zaman otomatik, EN mevcut, hazır sayfada TR listelenmiyor | TR/EN ve IANA dönüşümü ekibin sorumluluğunda |
| Müsaitlik ve çakışma | Personel ve hizmet takvimi, yazmadan önce iş kuralları tekrar uygulanmalı | Bağlı takvimlerin meşgul saatleri. FreeBusy sorgusu tek başına kilit sağlamaz | Bağlı takvim ve etkinlik kuralları. Eşzamanlı istek sınanmalı | Kaynak bazlı veritabanı kısıtı, dış takvimle ayrıca uzlaşma |
| İleti ve değişiklik | E-posta, hatırlatma, politika kapsamında iptal ve yeniden planlama | Davet, iptal, uygun planda hatırlatma. Doğrudan yeniden planlama akışı teyit edilmeli | Onay ve değişiklik bağlantıları, gelişmiş otomasyon plana bağlı | Tamamı geliştirilmeli |
| Yönetim ve dışa aktarım | Shared Bookings TSV dönem raporu, Graph. Yönetim Microsoft'ta | Takvim ICS, özel alanlar ayrıca kontrol | CSV raporu yetki ve plana bağlı, API | Kontrollü CSV ve DB dışa aktarımı geliştirilebilir |
| Güvenlik ve bağımlılık | Entra uygulama izinleri geniş olabilir, Microsoft'a bağımlı | OAuth kapsamı, Google'a bağımlı | Ek veri işleyen, token ve webhook güvenliği | RLS, kimlik, yedek ve olay yönetimi UNEX'te. Barındırma ve e-posta bağımlılığı sürer |

Her dört seçenek için veri işleme sözleşmesi, alt işleyenler, erişim ülkeleri, saklama, silme ve dışa aktarımdaki alanlar doğrulanmalı. TSV/ICS/CSV tek başına geri yüklenebilir yedek sayılmaz.

## 4. Karar önerisi

Önce Microsoft 365 lisansını, Shared Bookings erişimini ve yetki sınırını doğrula. Uygunsa K-1 ekranını koruyarak sunucu tarafında Graph adayını değerlendir. getStaffAvailability için devredilmiş yetki desteklenmiyor. En düşük uygulama izni Bookings.Read.All. Oluşturma için BookingsAppointment.ReadWrite.All. Bu kapsamlar kurumsal risk incelemesinden geçmeden izin verme. Uygulama izinleriyle çalışma saati, personel ve hizmet kuralları sunucuda da uygulanmalı.

Uygun değilse mevcut kurumsal takvim Google ise önce Google'ı, özel ekran ve maliyet öne çıkarsa Calendly API'yi değerlendir. Calendly 3 Kasım 2026 tarihli duyurusunda Free dahil Scheduling API ve webhook erişimini açtı. Planın etkinlik türü ve API hız sınırları sürüyor. Ücretsiz API dört bağımsız hizmet garantisi vermez. D seçeneğini güvenlik ve işletim koşulları sağlanana kadar ertele.

Tek kesin rezervasyon kaynağı seçilmeli. Harici takvim esas ise bekleyen talepler için ayrıca onaylı özel kayıt alanı gerekir. Bookings'e talep aşamasında randevu yazılmaz. Herkese açık sağlayıcı bağlantısı ziyaret onayını atlatmamalı. İki bağımsız takvime paralel kesin kayıt yapılmaz.

## 5. İş kuralları önerisi

| Tür | Süre | Yöntem | Sorumlu önerisi | Hazırlık |
|---|---:|---|---|---:|
| Ticari iş birliği | 30 dk | Çevrim içi veya telefon | Satış | 15 dk |
| Ürün ve teknik bilgi | 30 dk | Çevrim içi veya telefon | Teknik ekip ve satış | 15 dk |
| İhracat ve tedarik | 45 dk | Çevrim içi veya telefon | İhracat | 15 dk |
| Fabrika ziyareti | 60 dk | Yalnız tesiste | Tesis yetkilisi ve ev sahibi | 30 dk |

- Önerilen görüşme penceresi Europe/Istanbul saatinde pazartesi–cuma 09.00–12.00 ve 13.30–17.00. Görüşme ve ardından hazırlık süresi pencereye sığmalı. Hafta sonu, Türkiye resmî tatilleri, yarım günler, şirket kapanışları ve personel izinleri takvim sorumlusunca kapatılmalı. Bu saatler mevcut kurumsal çalışma saatlerini değiştirmez.
- En erken bir iş günü, ziyaretlerde üç iş günü önceden. En ileri 30 takvim günü. Dil TR veya EN, eşleşen kişi bulunmazsa alternatif önerilir. Personel ve yedek isimleri atanmadı.
- İlk sürümde tümü manuel onaylı. Standart görüşmelerde otomatik onay yalnız ayrı kararla ve çakışma testi sonrasında. Ziyarette her zaman tesis yetkilisinin açık onayı, kapasite ve ev sahibi doğrulaması gerekir.
- Değişiklik ve iptal standartta 24 saat, ziyarette 48 saat öncesine kadar doğrulanmış müşteri veya yetkili tarafından istenebilir. Daha geç talepleri ekip yönetir. Ziyaretin yeni saati tekrar onaylanır.

## 6. Durumlar ve bildirim

| Durum | Yetkili ve koşul |
|---|---|
| Talep alındı | Sunucu giriş doğrulaması ve tekil talep kaydı sonrası referans verir. Saat tutulmaz. |
| Değerlendirme bekliyor | Koordinatör veya görev atama servisi uygun ekibe atar. Eksik bilgi ve alternatif saat burada ele alınır. |
| Onaylandı | Yetkili, ziyaretse tesis yetkilisi onaylar. Sunucu güncel müsaitliği tekrar kontrol eder. Takvim kaydı doğrulanınca kesinleşir. |
| Yeniden planlandı | Doğrulanmış talep ve yetkili kararıyla yeni saat kesinleşince eski kayıt güncellenir. Başarısızlıkta eski saat korunur. |
| İptal edildi | Doğrulanmış müşteri veya yetkili. Kesin kayıtta takvim iptali teyit edilince kapasite açılır. Bekleyen talep geri çekilebilir. |
| Tamamlandı | Görüşme bitiminden sonra ev sahibi gerçekleştiğini doğrular. Zaman geçmesi tek başına yeterli olmaz. |
| Reddedildi | Yetkili, bekleyen talebi uygunluk veya politika gerekçesiyle reddeder. Müşteriye iç not gösterilmez. |

Talep → bekleme → onay veya ret. Onaylı ve yeniden planlanmış kayıtlar değiştirilebilir, iptal edilebilir veya tamamlanabilir. Son durumlar doğrudan yeniden açılamaz. Zaman aşımı veya belirsiz sağlayıcı yanıtında teknik uzlaştırma işareti kullanılır. Kesin mesaj verilmez. Çakışmada alternatif istenir.

| Kanal | Öneri ve sınır |
|---|---|
| Kurumsal e-posta | Ayrı onayla talep referansı ve bekleme açıklaması. Yetkiliye yalnız güvenli ekran bağlantısı. Hassas serbest metin ekleme. |
| Takvim daveti | Sadece kesinleşince gönder. Aynı etkinliği güncelle veya iptal et. Sağlayıcı ve uygulamanın çift e-posta göndermesini önle. |
| Manuel onay | İlk aşamada tüm görüşmeler için sorumlu ve yedek. Bir iş günü içinde değerlendirme hedefi, müşteriye garanti verilmez. |
| Yönetim ekranı | Rol bazlı bekleyenler, çakışma ve teslim hataları. E-posta kesintisinde iş takibi sürer. |
| WhatsApp | Varsayılan kapalı. Ayrı kanal tercihi ve onay olmadan gönderim yok. Mevcut teklif akışından bağımsız. |

## 7. D seçeneği için mimari taslağı

Mevcut unex-web-formlari korunur. Aşağıdakiler kavramsal nesnelerdir. Hiçbiri kurulmadı.

- Tür, süre, yöntem ve dil kuralları. Yetkili personel, rol ve kaynaklar. Haftalık çalışma pencereleri, tatil ve istisnalar. Müsaitlik bunlardan dolu aralıklar ve tamponlar çıkarılarak üretilir.
- Talepte doğrulanmış iletişim, tercih ve durum bulunur. Kesin rezervasyonda talep kimliği, personel, oda, başlangıç, bitiş, hazırlık sonu, dış etkinlik kimliği ve sürüm bulunur. Tarihler UTC anı ve IANA bölgesiyle tutulur. Yaz saati geçişindeki geçersiz veya belirsiz yerel saatler reddedilir veya açık ofsetle netleştirilir.
- Talep geçmişi aktör, zaman, eski ve yeni durum, gerekçe kodu ile tutulur. Bildirim kuyruğunda işlem kimliği, kanal, deneme sayısı, sonuç ve sonraki deneme yer alır. Müşteri bilgisi loglara kopyalanmaz.
- Tarayıcı yalnız sunucudaki dar kapsamlı uçlara erişir. Müsaitlik çıktısı kişileri ve diğer etkinlikleri açıklamaz. Her geçişte rol, girdi, saat, istisna ve kaynaklar tekrar doğrulanır. Yönetim sırrı tarayıcıya verilmez.
- Tek veritabanı işleminde kaynakları sabit sırayla kilitle. Personel ve oda için ayrı kaynak tahsisleri kullan. Etkin tahsislerde başlangıç dahil, hazırlık sonu hariç zaman aralıklarının kesişmesini PostgreSQL dışlama kısıtıyla engelle. Talep kimliği ve tekrar anahtarı tekil olsun. Aynı anahtar farklı içerikle reddedilsin. Durum ve bildirim kuyruğu birlikte yazılsın.
- Dış sağlayıcıyla tek atomik işlem varsayma. Kesinleştirme sırasında tek yazıcı, son müsaitlik sorgusu, ilişkilendirme kimliği ve yanıt doğrulaması kullan. Yanıt kaybolursa önce mevcut etkinliği ara. Belirsizlik çözülmeden tekrar oluşturma. Dış takvimde paralel yazma engellenemiyorsa otomatik onayı kapalı tut.
- Özel şema, RLS ve varsayılan ret. Anon ve genel authenticated rollerine doğrudan kayıt veya liste erişimi verilmez. Atanmış personel yalnız kendi kapsamını görür. Tesis kararını yalnız tesis rolü verir. Yönetici MFA, grant, view, RPC ve servis anahtarı sınırları ayrıca denetlenir. Kısa ömürlü, tek kullanımlık, özeti saklanan iptal/değişiklik bağlantıları kullanılır. Bağlantıyı açmak tek başına durum değiştirmez.
- Sunucuda boyut, biçim, izinli değer, yöntem ve tarih kontrolleri. İstek ve iletişim temelli hız sınırı, kötüye kullanım halinde ek doğrulama, tekrar önleme, sınırlı ve gecikmeli bildirim denemesi. Başarısız bildirim ikinci rezervasyon oluşturmaz.
- Önceki geniş grant, eski tablolar, RLS/Data API, CV Storage, sahipsiz dosya, spam ve ortam ayrımı başlıkları için güncel kapanış kanıtı aranır. Bunlar burada yeniden kanıtlanmış açıklar değildir. Preview ve geliştirmede gerçek kayda erişilemeyeceği gösterilmeden entegrasyon testi yapılmaz. 004/C güvenlik değerlendirmesi ve düzeltme onayı ayrı kalır.
- Free düşük etkinlikte duraklayabilir. Yapay canlı tutma önerilmez. Kesintide talep kabul edilmiş gibi gösterilmez. Üretim öncesi şifreli bağımsız yedek, sınırlı erişim, saklama döngüsü ve izole geri yükleme provası gerekir. Storage nesneleri ayrıca ele alınır. Geri yüklemede silme listesi ve dış takvim karşılaştırılır, eski bildirimler yeniden gönderilmez. Kabul edilebilir veri kaybı ve kurtarma süresi kullanıcı kararıdır.

## 8. Veri minimizasyonu

Önerilen asgari alanlar ad, e-posta, görüşme türü, yöntem, dil, saat ve bölgedir. Telefon yalnız telefon görüşmesinde gerekli olsun. Şirket ve ülke iş gerekçesi varsa sorulsun. Tür yeterliyse konu tekrarlanmasın. Not isteğe bağlı ve sınırlı olsun. Adres, kimlik, belge, ikinci e-posta ve özel nitelikli bilgi istenmesin. Ziyaret güvenlik bilgileri ancak ayrı gerekçe ve süreçle değerlendirilir.

Toplama anında TR/EN aydınlatma taslağı veri sorumlusunu, amaçları, aktarılacak tarafları ve amaçlarını, toplama yöntemini, hukuki sebebi, hakları ve başvuru yolunu açıklamalı. Aydınlatma ile açık rıza ayrılmalı. Pazarlama izni rezervasyona bağlanmamalı. Sağlayıcı sözleşmesi, veri bölgeleri, uzaktan erişim, alt işleyenler ve yurt dışı aktarım mekanizması hukuk incelemesine tabidir. Mevcut Supabase bölgesi de kapsamdadır.

İlk değerlendirme önerisi kapanmış ret ve iptaller için 30 gün, tamamlanan görüşmeler için 90 gün, kişisel içeriksiz teknik teslim kayıtları için 30 gündür. Bunlar yasal süre veya onaylı politika değildir. Süresi geçmiş bekleyen talepler haftalık değerlendirilir. Amaç sona erdiğinde geçerli başka neden yoksa silme, yok etme veya anonimleştirme sağlayıcı, posta, takvim, günlük ve yedek döngüsüne uygulanır. İstisna ve imha kanıtı kaydedilir.

## 9. Entegrasyon kabul denetimi

Yalnız izole ortam, sentetik kişiler ve kontrollü takvimle. Bunlar K-2 test sonuçları değildir.

| Hedef | Doğrulama ve beklenen sonuç |
|---|---|
| TR/EN | Dört girişten iki dilde beş adım. Varsayılan TR, eşdeğer EN, hatalar ve davetler doğru dilde. |
| Saat dilimi | İstanbul, UTC, New York yaz/kış, gün değişimi ve yarım saatlik bölge. Her gösterim aynı UTC anına dönmeli. |
| Gerçek müsaitlik | Test takvimine sonradan meşgul aralık ekle. Eski sayfadan kesinleştirme reddedilmeli. |
| Çakışma | Aynı personel veya oda için paralel iki onay. En çok bir etkinlik ve tek davet. |
| Geçmiş tarih | İstemci saati değiştirilse bile sunucu geçmiş anı reddetmeli. |
| Çalışma takvimi | Tatil, yarım gün, izin, mola, tampon ve ileri tarih sınırları uç değerlerle denenmeli. |
| Yetki | Anon, başka personel ve süresi dolmuş bağlantı veri okuyamamalı, değiştirememeli. |
| Ziyaret | Tesis rolü olmadan UI ve sunucu üzerinden kesinleşme engellenmeli. |
| Form | Eksik, uzun, bozuk veri ve uygunsuz yöntem sunucuda reddedilmeli. |
| Tekrar | Çift tık ve yinelenen bildirim aynı talebi çoğaltmamalı. |
| Kurtarma | Sağlayıcı kaydından sonra yanıtı kes. Uzlaştırma ikinci etkinlik oluşturmamalı. |
| İptal ve değişiklik | Eski bağlantı tekrar kullanılamamalı. Çakışan yeni saat eski kaydı bozmamalı. |
| Veri koruma | Ağ, URL, log, dışa aktarım ve silme provasında gereksiz alan veya sır bulunmamalı. |
| Mobil | 320, 390, 768 ve 1024 pikselde klavye açıkken takvim ve düğmeler taşmamalı. |
| Erişilebilirlik | Tab, Shift+Tab, Enter, ekran okuyucu, adım odağı ve hata duyurusu elle sınanmalı. |
| Görsel koruma | K-1 ekranlarıyla masaüstü ve mobil karşılaştırma. Header, teklif, iletişim, küre ve önceki bölümler regresyon kontrolünden geçmeli. |

## 10. 008/K-3 önerisi

1. Kullanıcıdan sağlayıcı araştırma yönü, kurumsal takvim, lisans, sorumlu ve yedekler, hizmet saatleri, onay kuralları, bildirim kanalları, bütçe ve saklama kararlarını al.
2. Ayrı yetkiyle lisans, API kapsamları, veri işleme koşulları, açık güvenlik kayıtları ve izole test olanaklarını doğrula. Uygun değilse dur ve seçenekleri yeniden sun.
3. Onaylı ortamda sağlayıcıdan bağımsız sunucu arayüzü, talep deposu, durum makinesi ve sentetik takvimle başla. K-1 görünümünü koru. Prototip ile gerçek mod ayrı olsun.
4. Yetkilendirilen tek test takviminde müsaitlik, kesinleştirme, değişiklik, iptal ve uzlaştırmayı doğrula. Gerçek alıcıya bildirim kapalı olsun.
5. Kabul tablosunu bağımsız denetle. Geri dönüşte yeni yazmayı durdur, bekleyenleri uzlaştır, prototipe dön. Mevcut kayıtları otomatik silme. Canlı geçiş, maliyet, e-posta, WhatsApp ve altyapı değişiklikleri ayrı karar gerektirir.

## Resmî başvuru kaynakları

- Microsoft [lisans ve fiyat](https://www.microsoft.com/tr-tr/microsoft-365/business/microsoft-365-business-basic), [SSS](https://learn.microsoft.com/microsoft-365/bookings/bookings-faq), [müsaitlik](https://learn.microsoft.com/en-us/graph/api/bookingbusiness-getstaffavailability), [randevu oluşturma](https://learn.microsoft.com/en-us/graph/api/bookingbusiness-post-appointments), [iş kuralları](https://learn.microsoft.com/en-us/graph/bookingsbusiness-business-rules), [raporlama](https://learn.microsoft.com/en-us/microsoft-365/bookings/reporting-info).
- Google [planlar](https://support.google.com/calendar/answer/16287038), [ücretler](https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans), [FreeBusy](https://developers.google.com/workspace/calendar/api/v3/reference/freebusy/query).
- Calendly [ücretler](https://calendly.com/pricing/), [API duyurusu](https://developer.calendly.com/release-notes/2026/11/3), [raporlama](https://calendly.com/help/tracking-and-reporting).
- Supabase [ücretler](https://supabase.com/pricing), [duraklatma](https://supabase.com/docs/guides/platform/free-project-pausing), [yedekler](https://supabase.com/docs/guides/platform/backups).
- KVKK [aydınlatma](https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-), [imha](https://www.kvkk.gov.tr/Icerik/2038/kisisel-verilerin-silinmesi-yok-edilmesi-veya-anonim-hale-getirilmesi), [yurt dışı aktarım](https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu).

## 008/K-2 merkezi yönetim kararı

Araştırma ve karar hazırlığı kabul edildi. ProMail korunacak ve ilave abonelik gerektirmeyen seçenekler öncelikli değerlendirilecek. Microsoft 365 ve Google Workspace lisansları henüz doğrulanmadı. Bu karar sağlayıcı seçimi veya gerçek rezervasyon entegrasyonu onayı vermez. Bağlayıcı kararlar [proje hafızasında](008K2-KALICI-KARARLAR.md) tutulur.
