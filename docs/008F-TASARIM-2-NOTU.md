# GÖREV 008/F — Tasarım 2 karar ve teslim notu

Bu not yalnızca 008/F kararlarını kaydeder. 007/D proje hafızası (AGENTS.md ve
`docs/` belge seti) henüz teslim edilmediği için bu dosya onun yerine geçmez;
merkezi yönetim kararıyla 008/F, 007/D beklenmeden yürütülmüştür. Eksik hafıza
içeriği tahminle oluşturulmamıştır.

## Bağlayıcı kararlar (15.12.2026)

- **Tasarım 2** (lacivert ağırlıklı, sinematik, Toruun referanslı) kesin ve
  nihai tercihtir. Tasarım 1 ve birleştirilmiş seçenekler iptal edilmiştir.
  Karar ana sayfayla sınırlı değildir; bütün alt sayfaların ortak tasarım
  sistemini kapsar.
- Tasarım prototipi görsel referanstır, mevcut kullanıcı kararlarını geçersiz
  kılmaz: Fiyat Teklifi Al ve WhatsApp akışı, Kurumsal menüsü (Kalitemiz,
  İhracat), Katalog, Unex Lidas, Inter/Poppins/Caveat, onaylı kurumsal metinler
  korunur. Blog eklenmez. Doğrulanmamış kurumsal iddia kullanılmaz.
- **Görüşme Planla**, Fiyat Teklifi Al'dan ayrı bir ticari işlevdir. Şimdilik
  `/gorusme-planla` (EN `/en/schedule-a-meeting`) bilgi sayfasına gider; gerçek
  rezervasyon ve yeni veri kaydı oluşturmaz, mevcut mesaj formuna, WhatsApp'a ve
  telefona yönlendirir. Sağlayıcı entegrasyonu (ör. Microsoft Bookings) ayrı
  görevdir.
- Türkçe varsayılan açılış ve eşdeğer İngilizce sayfalar korunur.
- Teslim yöntemi: `feat/008-premium-anasayfa` dalı, git bundle. Main, push, PR,
  merge, deploy, Supabase ve Netlify değiştirilmez.

## Uygulanan değişiklikler

| Alan | Dosya |
|---|---|
| Premium ana sayfa (TR/EN) | `components/premium-home.tsx`, `app/page.tsx`, `app/en/page.tsx` |
| Yeni arayüz metinleri | `lib/premium-content.ts` (onaylı metinler `translations.ts`'ten okunur) |
| Görüşme Planla bilgi sayfası | `components/meeting-info.tsx`, `app/gorusme-planla/page.tsx`, `app/en/schedule-a-meeting/page.tsx` |
| Lacivert header, Görüşme Planla düğmesi, dil eşlemesi | `components/header.tsx` |
| Footer bağlantısı | `components/footer.tsx` |
| Sitemap | `app/sitemap.ts` (`/gorusme-planla` eklendi) |
| Stiller | `app/globals.css` (dosya sonunda ayrı "GÖREV 008/F" bloğu; eski kurallar silinmedi) |
| Medya | `public/premium/` (008D4 dekoratif varlıklar), `public/media/` (gerçek drone ve tesis türevleri) |

Ana sayfadan kaldırılan bileşenler (`AboutSummary`, `ProductPreview`, eski
`Hero`) silinmedi; depoda duruyor. Onaylı metinleri yeni bölümlerde aynen
kullanılıyor.

## Medya kaynakları

| Web dosyası | Kaynak | Not |
|---|---|---|
| `media/hero-drone-1080.mp4` (3,6 MB) | `C:\DRON GÖRÜNTÜLERİ\UNEXGIDA4.MP4` (4K HEVC, 14,9 sn) | 1920×1080, 30 fps, H.264, sessiz |
| `media/hero-drone-540.mp4` (0,9 MB) | aynı | 960×540, mobil |
| `media/hero-drone-poster.webp` | aynı videonun ilk karesi | poster |
| `media/dji0077-1920.webp`, `-960.webp` | `DJI_0077.JPG` | azaltılmış hareket ve görüşme sayfası |
| `media/fabrika-degirmen-1600.webp` | `UnexGıda- Fabrika Görselleri\5-4K.png` | üretim bandı |
| `media/fabrika-laboratuvar-1600.webp` | `UnexGıda- Fabrika Görselleri\1- 4K.png` | kalite kartı |
| `premium/gv-*.webp` | 008D4 paketi `web/` (yeniden boyutlandırıldı) | dekoratif; gerçek tesis varlığı değildir |
| `premium/gv-*.svg` | 008D4 paketi `svg/` (bayt düzeyinde aynı) | ikon ve motif |

Orijinal dosyalar değiştirilmedi. `3-4K.png` (kontrol odası) ekranlarda
okunabilir operasyonel bilgi bulunabileceği için yayın onayına kadar
kullanılmadı.

## Doğrulama (bulut çalışma kopyası)

- TypeScript: 0 hata. ESLint: 0 hata, 2 uyarı (önceki UG-006B-01, değişmedi).
- Production build: başarılı (Google Fonts erişimi olmadığından, proje dışında
  `@fontsource` dosyalarıyla `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` ve
  `next build --webpack` kullanıldı; kaynak koda font değişikliği yapılmadı).
- Tarayıcı: 31/31 davranış kontrolü başarılı; 320–1920 px aralığında yatay
  taşma yok; azaltılmış hareket tercihinde video yüklenmiyor.

## Açık konular

- UG-006A-03: turuncu üzerine beyaz metin kontrastı (yaklaşık 2,83:1) Tasarım
  2'de de sürüyor; marka rengi değişikliği kullanıcı onayı gerektirir.
- "Buğdaydan Dünyaya" üst etiketi Tasarım 2'den alınmış yeni bir metindir;
  kurumsal onaya sunulmalıdır.
- Değirmen fotoğrafında makine üreticisinin markası görünüyor; yayın uygunluğu
  teyit edilmeli.
- Alt sayfaların Tasarım 2'ye taşınması sonraki görevdir.
- 007/D proje hafızası teslimi bekliyor.
