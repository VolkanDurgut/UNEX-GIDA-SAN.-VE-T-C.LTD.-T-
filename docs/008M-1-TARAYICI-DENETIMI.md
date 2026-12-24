# 008/M-1 — Gerçek tarayıcı ve premium ana sayfa bütünlük denetimi

18 Aralık 2026. Durum, bağlı Chrome oturumunda görsel doğrulamayı engelleyen görünürlük sorunu nedeniyle kısmi. Kanıtlar gerçek Next.js geliştirme sunucusundan alındı. Uygulama kaynak kodu değiştirilmedi.

## Başlangıç bütünlüğü ve ortam

- Dal `feat/008-premium-anasayfa`. HEAD `8dd0ada36ca79e621b61551c88950138ea7c412e`. `main` ve `origin/main` `8b8c9753059cec04cdafa37ffdc8f6d15e7e4333`.
- Stage boş. Başlangıçta izlenen değişiklikler `components/footer.tsx` ve `components/premium-home.tsx` idi. İzlenmeyen 008/L çıktıları `components/home-closing.module.css`, `components/home-contact.tsx` ve `docs/008L-ILETISIM-FOOTER.md` idi. Üç bundle ve bir patch izlenmeyen durumda kaldı. SHA-256 özetleri 008/L ile eşleşti. `CLAUDE.md` özeti değişmedi.
- `premium-home.tsx` farkı iletişim bileşeninin import ve eklenmesiyle sınırlı. Başlık, Hero, hikâye, vitrin, üretim, kalite, ihracat ve görüşme bileşenlerinin kaynak dosyalarında ilave fark yok.
- Yönetilen terminalde yerel dev sunucusu başlatma `listen EACCES 127.0.0.1:3000` ile durdu. Mevcut dev sunucusuna bağlı Chrome’dan `127.0.0.1:3000` ve `localhost:3000` üzerinden erişildi. Yeni paket, sistem ayarı veya altyapı değişikliği yapılmadı.

## 12 bölüm ve öncelikli kontroller

| Bölüm | Gerçek tarayıcı sonucu |
| --- | --- |
| Header ve navigasyon | DOM mevcut. Header animasyon başlangıcındaki opaklıkta kaldı. Görsel ve etkileşim kabulü açık. |
| Sabit fabrika Hero | Başlık DOM’da mevcut. Üst sarmalayıcı görünmez kaldığı için görsel kabul açık. |
| Başaktan Una | Değirmen SVG’si 1440 px TR’de yaklaşık 735 px yüksekliğinde layout alanına sahip. Buğday ve un katmanlarında beklenen yerel WebP yolları hesaplandı. Boyanmış görünüm ve animasyon kabulü açık. |
| Undan Hamura | Bölüm ve metin DOM’da mevcut. Katman ve geçiş kabulü açık. |
| Hamurdan Lezzete | Bölüm ve metin DOM’da mevcut. Katman ve geçiş kabulü açık. |
| Ürün vitrini | 11 hedef ölçümde altı bağlantı aynı satırda. 1440 px TR’de rayın kaydırma alanı genişliğinden büyük ve son görselin sağ kenarı rayı yaklaşık 28 px aşıyor. Gerçek görünür kırpma ve mobil kullanıcı kaydırması açık. Çevrim dışı ikinci satır gözlemi DOM düzeninde tekrarlanmadı. |
| Üretim | Bölüm ve metin DOM’da mevcut. Görsel kabul açık. |
| Kalite ve laboratuvar | Bölüm ve metin DOM’da mevcut. Görsel kabul açık. |
| İhracat ve dünya küresi | Canvas ölçülen viewport’lar içinde kaldı. 1440 px’de yaklaşık sol 726, genişlik 612; 390 px’de sol 26, genişlik 323. Türkiye vurgusu, boyanmış kadraj, dönüş, etkileşim ve ekran dışında durdurma açık. |
| Görüşme planlama | TR ve EN ana sayfa davet başlıkları DOM’da mevcut. Prototipin etkileşimi ve dil kabulü açık. |
| İletişim | TR ve EN başlıkları DOM’da mevcut. Görsel ve bağlantı etkileşim kabulü açık. |
| Footer | Üst sarmalayıcının dışında boya alıyor. TR ve EN grup başlıkları ölçüldü ve gerçek ekran görüntülerinde footer göründü. Tüm bağlantıların işlevsel regresyonu bu aşamada doğrulanmadı. |

## Genişlik ve dil

TR ve EN için 1920, 1440, 1280, 1024, 900, 768, 430, 390, 360 ve 320 px genişlikler ölçüldü. 901 px isteğinde tarayıcı 902 px bildirdi. 900 px’de masaüstü teklif düğmesi gizli, 902 px’de görünür olarak ölçüldü. Tam 901 px kontrolü açık. 320 px EN DOM’da mobil menü düğmesi mevcut. Tüm ölçümlerde belge yatay taşması `scrollWidth - clientWidth = 0`. Ürün rayının kendi yatay kaydırma alanı bu belge ölçümünden ayrıdır.

`/` Türkçe, `/en` İngilizce içeriği sağlıyor. İngilizce başlık ve footer grup başlığı doğrulandı. Manuel dil bağlantısı eşdeğer `/` hedefini içeriyor. Tıklamadan sonra rota geçişi tamamlanmış olarak doğrulanamadı. `/en` sayfasında kök HTML dili `tr` olarak gözlemlendi.

## Önceliklendirilmiş bulgular

| Kimlik | Öncelik | Bölüm, genişlik ve dil | Beklenen ve gözlenen |
| --- | --- | --- | --- |
| UG-008M1-01 | P0 | Ana sayfa, TR 1440 px, EN 390 px ve ikinci yerel adreste TR 1536 px | Beklenen, açılış animasyonundan sonra Header ve ana içeriğin görünmesi. Ekran görüntülerinde ana alan beyaz kaldı. `main` üstünde `opacity:0;filter:blur(6px)`, Header’da `opacity:0` ölçüldü. `app/template.tsx` içeriği bu başlangıç durumuyla uyumlu. Nedenin uygulama geneli mi bağlı tarayıcı oturumu mu olduğu kesinleşmedi. P0, bu denetimde görsel kabulü engellemesini ifade eder. |
| UG-008M1-02 | P2 | HTML dil bildirimi, EN ölçüm matrisi | Beklenen `lang=en`. `/en` rotasında belge `lang=tr` bildirdi. |
| UG-008M1-03 | P3 | Kaydırma animasyonu, TR 1536 px | Önceki uyarı tekrar gözlendi. Framer Motion kaydırma hesabı için kapsayıcının `relative`, `fixed` veya `absolute` olması gerektiğini bildiriyor. Uyarının hangi bileşenden kaynaklandığı ve beyaz ekranla ilişkisi doğrulanmadı. |

İncelenen konsol penceresinde açık bir React hydration hata kaydı görülmedi. Gözlemlenen tamamlanmış görseller arasında kırık kayıt yoktu. Bu sonuç yüklenmeyen veya görünüm alanı dışında kalan bütün istekleri kapsamaz. Ağ istek durumları ve yerleşim kayması ölçümü tamamlanmadı. Yönetilen terminalde Google Fonts ana bilgisayarının DNS çözümlemesi başarısız oldu. Bağlı tarayıcı `document.fonts.status=loaded` bildirdi. Bu değer Google Fonts isteklerinin başarıyla tamamlandığını tek başına doğrulamaz.

## Kanıt ve yeniden doğrulama

TR 1440 px ve EN 390 px için gerçek tarayıcı tam sayfa yakalamaları görünürlük bulgusunun kanıtıdır. Footer görünürken ana içerik boyanmadı. Bölüm bazlı görsel kabul fotoğrafları bu nedenle eksik. Çevrim dışı görsellerle değiştirilmedi.

Mevcut süreç normal Windows tarayıcısında kontrol edilmeli. Sunucu durduysa, normal Windows PowerShell’de proje kökünden `npm.cmd run dev -- --hostname 127.0.0.1 --port 3000` kullanılabilir. Yeni girişte `/` ve `/en` için Header ile ana içeriğin görünmesi teyit edildikten sonra 008/M-1’in açık ölçümleri ve ekran görüntüleri tamamlanabilir. Uygulama düzeltmesi, commit, push ve yayın ayrı yetki gerektirir.
