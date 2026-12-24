# 009/A · Premium site dönüşümü

## Toru Un alt sayfa envanteri

22 Aralık 2026 tarihinde [Toru Un ana sayfasının](https://toruun.com/tr/ana-sayfa) menüsü, alt bağlantıları ve listelerinden ulaşılan 56 Türkçe içerik rotası gerçek Chrome oturumunda incelendi. Aşağıdaki yollar `https://toruun.com` alan adına göre verilmiştir. Masaüstü ölçümü 1280 px, mobil ölçüm 390 px genişliğindedir. Mobilde ortak menü hamburger altında toplanıyor. Ana başlıklarda Poppins, düz metin alanlarında koyu yeşil ve krem, fotoğraf üstünde beyaz kullanılıyor.

| Sayfa adresi | Açılış ve bölüm akışı | Etkileşim ve mobil kullanım |
| --- | --- | --- |
| `/tr/tarihce` | Krem panel, 72 px koyu başlık, ardından tarih ve fotoğrafla ilerleyen kilometre taşları | Fotoğraf düğmeleri ve dikey anlatı. Mobil başlık 40 px, tarih ve içerik tek akışta. |
| `/tr/vizyon-misyon` | Belirgin üst boşluk, 56 px koyu başlık, iki editoryal metin bölümü | Doğrusal okuma. Mobil başlık 30 px. |
| `/tr/uretim` | 56 px metin açılışı, üretim süreci, tesis galerisi | Galeri okları ve göstergeler. Mobil başlık 30 px. İlk yüklemede belgeyi aşan galeri rayı ölçüldü. |
| `/tr/celik-silo` | 56 px altyapı açılışı, depolama anlatısı, galeri | Galeri rayı. Mobil başlık 30 px. İlk yüklemede yatay taşma ölçüldü. |
| `/tr/silobas` | 56 px dökme un açılışı, sevkiyat açıklaması, galeri | Görsel galeri. Mobil başlık 30 px. İlk yüklemede yatay taşma ölçüldü. |
| `/tr/laboratuvar` | Fotoğraf üzerinde 96 px beyaz açılış, hammadde ve mamul analizi bölümleri | İki görsel galeri. Mobil başlık 36 px. |
| `/tr/kalite-belgeleri` | 89 px beyaz başlık, belge türleri ve sertifika görselleri | Sertifika düğmeleri ve kaydırıcı. Mobil başlık 40 px. |
| `/tr/sirket-politikalarimiz` | Görsel üzerinde 96 px beyaz başlık, ardından konuya göre politika bölümleri | Başlıklarla taranabilen uzun içerik. Mobil başlık 36 px. |
| `/tr/urunlerimiz` | Fotoğraflı 96 px beyaz başlık, kategori düğmeleri, ürün kartları | Filtrelerden ürün detayına geçiş. Mobil başlık 36 px. |
| `/tr/iletisim` | Üstte harita, ardından tesis bilgileri ve iletişim formu | Harita ve form ayrı erişim yolları. Mobil ilk içerik başlığı 32 px. |
| `/tr/teklif-al` | 40 px sade başlık, kısa yönlendirme ve form | Doğrudan form akışı. Mobil başlık 32 px. |
| `/tr/insan-kaynaklari` | 56 px başlık, kısa açıklama ve başvuru alanı | Başvuru formu. Mobil başlık 30 px. |
| `/tr/blog` | 60 px başlık, başlık ve görsellerle yazı listesi | Karttan detay sayfasına geçiş. Mobil başlık 36 px. |
| `/tr/faydali-bilgiler` | Fotoğraflı 96 px beyaz başlık, konu ve alt başlıklara ayrılan teknik içerik | Tarama odaklı uzun metin. Mobil başlık 36 px. |
| `/tr/kvkk-bilgilendirme` | Sade 56 px açılış ve başlıklarla ayrılan yasal içerik | Metin ağırlıklı, mobil başlık 30 px. |

### Ürün detayları

Aşağıdaki her adres `/tr/urunler/` ön ekini kullanır. Ortak akış ürün başlığı, ürün görseli ve teknik açıklamadır. Masaüstünde başlık ölçümü 72 px, 390 px mobilde 30 px. Bu grupta 390 px ölçümünde belgeyi aşan yatay kaydırma görülmedi. İlk masaüstü ölçümünde Pide Unu zaman aşımına uğradı ve mobil ölçümünde açıldı.

- `hamburger-ve-sandvic-unu`, `pizza-unu`, `tost-unu`, `biskuvi-ve-gofret-unu`, `kek-ve-pandispanya-unu`, `miks-unu`, `noodle-unu`, `yem-unu`
- `uretim-prosesine-ozel-un`, `milfoy-unu`, `dondurulmus-pizza-unu`, `dondurulmus-manti-unu`, `dondurulmus-borek-unu`, `kruvasan-unu`, `dondurulmus-unlu-mamuller-unu`
- `acma-ve-pogaca-unu`, `borek-ve-yufka-unu`, `pasta-unu`, `baklava-unu`, `pide-unu`, `manti-unu`, `simit-unu`, `sari-un`, `tam-bugday-unu`, `koy-unu`
- `tandir-unu`, `karafirin-ekmek-unu`, `tas-firin-ekmek-unu`, `matador-ekmek-unu`, `kombine-ekmek-unu`, `beyazfirin-ekmek-unu`

### Blog ve haber detayları

Alt sayfalar ortak olarak 36 px başlık, ana görsel, yazı akışı ve site navigasyonunu kullanıyor. Başlık 390 px ölçümünde de 36 px kaldı. Alt sayfalarda ayrı bir açılış animasyonu doğrulanmadı. Üretim ve kalite galerilerinde kaydırıcı kontrolleri gözlendi.

- `/tr/blog/` altında `ur-ge-and-recete-gelistirme-prosese-ozel-formulasyon-sureci`, `i-hracatta-gida-guvenligi-sertifikasyonlari`, `endustriyel-tortilla-ve-lavas-uretiminde-sifir-sapma`, `donuk-unlu-mamul-hatlarinda-fire-orani-nasil-dusurulur`, `dogru-un-secimi-uretim-maliyetinizi-nasil-etkiler`, `dogru-bugday-secimi`.
- `/tr/haberler/` altında `uludag-universitesi-ogrencilerinin-toru-un-ziyareti`, `lojistik-filomuz-yeni-arac-yatirimlariyla-guclendi`, `yangin-ve-acil-durum-tatbikati-gerceklestirildi`, `kus-girisini-onleyici-ag-uygulamasi`, `haccp-personel-egitimimizi-gerceklestirdik`.

Footer’daki e-katalog bir sayfa adresine gitmedi ve bu oturumda okuyucu doğrulanamadı. Görüşme bağlantısı harici Outlook rezervasyonuna, Bilgi Toplum Hizmetleri bağlantısı harici Belgemodül sayfasına yöneliyor. Toru Un’un incelenen gezinmesinde müstakil bir İhracat sayfası bulunmadı. Formlara veri girilmedi.

## UNEX GIDA karşılaştırmalı envanteri

16 sabit TR/EN adresi ve ortak şablondaki 12 ürün detay adresi kaynak koddan envantere alındı. Yerel Chrome toplu taramasında bazı rotalar derleme veya gezinme zaman aşımına uğradı. Bu rotaların içerik durumu kaynak koddan incelendi. Tarayıcı testi bu rotalar için açık.

| UNEX GIDA sayfası | Toru Un referansı | Mevcut durum | Önerilen premium geliştirme |
| --- | --- | --- | --- |
| `/` · `/en` | `/tr/ana-sayfa` | 12 bölüm görsel olarak onaylı | Onaylı düzeni görsel standart olarak kullan |
| `/hakkimizda` · `/en/about` | `/tr/tarihce`, `/tr/vizyon-misyon` | Kurumsal metinler, tesis videosu, sayaçlar, belgeler ve iletişim | Gerçek tesis açılışı, krem hikâye, katmanlı tesis anlatımı, lacivert istatistikler ve iletişim çağrısı |
| `/urunlerimiz` · `/en/products` | `/tr/urunlerimiz` | Altı ürün ve kullanım alanı filtreleri | Mevcut filtrelerin üzerine okunaklı vitrin ve mobil kartlar |
| `/urunlerimiz/[slug]` · `/en/products/[slug]` | `/tr/urunler/[slug]` | Altı ürünün TR/EN detayları, teknik değerler, benzer ürünler, mesaj bağlantısı | Ortak editoryal detay şablonu ve görünür sipariş çağrısı |
| `/kalitemiz` · `/en/quality` | `/tr/laboratuvar`, `/tr/kalite-belgeleri` | Hijyen, laboratuvar anlatısı, belgeler | Gerçek kontrol fotoğrafları ve belgeler arasında net hiyerarşi |
| `/ihracat` · `/en/export` | Doğrudan karşılık yok. Ana sayfadaki dış pazar ve `/tr/silobas` lojistik anlatısı | İhracat sayfası ve katalog okuyucusu | Onaylı tedarik anlatısı, görsel sevkiyat akışı ve mevcut okuyucu |
| `/katalog` · `/en/catalog` | Footer’daki e-katalog girişi. Ayrı rota doğrulanmadı | Okuyucu ve indirme | Okuyucu ve indirme eylemlerini mobilde daha görünür kıl |
| `/iletisim` · `/en/contact` | `/tr/iletisim`, başvuru için `/tr/insan-kaynaklari` | Harita, departman bilgilerinin ve formların sekmeleri | Bölüm gruplarını sadeleştir ve mevcut form girişlerini koru |
| `/gorusme-planla` · `/en/schedule-a-meeting` | Harici Outlook bağlantısı. Doğrudan site içi karşılık yok | Onaylı görüşme prototipi | Mevcut prototipi ortak görsel sisteme bağla |
| Mevcut Fiyat Teklifi Al kontrolü | `/tr/teklif-al` | Ortak teklif sihirbazı | Davranışı koruyarak açılış düğmesinin yerleşimini sayfa bazında doğrula |
| Ana sayfadaki Üretim bölümü | `/tr/uretim`, `/tr/celik-silo` | Bağımsız TR/EN rota yok | Hakkımızda onayından sonra gerçek tesis içeriğiyle ayrı sayfa değerlendir |

UNEX ürün detayları iki dilde aynı altı slug’ı kullanıyor. Biscuit Flour için `biskuvi-ve-gofret-unu`, Noodle and Pasta Flour için `noodle-unu` en yakın örnekler. `multi-purpose-flour`, `baker-flour`, `baker-plus-flour` ve `super-baker-flour` için birebir ürün karşılığı doğrulanmadı. Ekmeklik un detayları bilgi sunumu için örnek alınabilir. Toru Un’daki blog, haber, faydalı bilgiler ve ayrı politika sayfaları UNEX’te bağımsız rotalar olarak bulunmuyor. Başvuru UNEX iletişim akışında karşılanıyor.

## Ortak sistemin yayılım sırası

1. Hakkımızda’yı iki dilde görsel onaya sun. Lacivert, krem ve altın ile Poppins ve mevcut gövde tipografisini bileşen düzeyinde kullan.
2. Ortak Header’ın mevcut rota, dil, teklif ve mobil menü davranışlarını koruyarak alt sayfa düzenini ayrı bir görsel kabul adımında değerlendir. Ortak Footer’ın ana sayfadaki görünümünü diğer rotalara geçirirken mevcut kurumsal, ürün, katalog, sosyal ve iletişim bağlantılarını tek tek karşılaştır.
3. Sonraki rotaları ayrı ayrı doğrula. Üretim, Ürünler ve detay şablonu, Kalitemiz, İhracat, Katalog, İletişim ve Görüşme sırasını kullan. Masaüstü ve mobilde başlık, fotoğraf, bağlantı ve dil eşleşmesini sayfa bazında gözden geçir.

008/M-1 kapsamındaki geniş teknik denetim, görünürlüğün tekrar gözlemlenmesi, kaydırma uyarısı, dil, kısayol, form etkileşimleri ve performans ölçümleri [mevcut kayıtta](008M-1-TARAYICI-DENETIMI.md) duruyor. Normal Chrome oturumunda ana sayfa görünürlüğü ve EN açılışı daha sonra doğrulandı. Bu görevde kapsamlı teknik kabul tasarım geliştirmesinden sonraki aşamaya taşındı.

## Hakkımızda teslimi ve görsel kabul

- `/hakkimizda` ve `/en/about` aynı PremiumAbout bileşenini, mevcut kurumsal çevirileri, SEO adreslerini ve istatistik kaynaklarını kullanıyor. Tesis açılışı, tanıtım videosu, laboratuvar fotoğrafı, kalite rozetleri ve iletişim bağlantısı yerel.
- Temel TypeScript denetiminde hata yok. ESLint 0 hata ve yapılandırma dosyalarında 2 mevcut uyarı verdi. Chrome’da 1536 px Türkçe ve 390 px İngilizce görünümde yatay belge taşması ölçülmedi. Türkçe hikâye bağlantısı ve 30+, 1M+, 50+ sayaçları, İngilizce dil bildirimi ve bağlantı hedefleri kontrol edildi.
- İlk yerel sunucuda `.next/dev/prerender-manifest.json` ayrıştırma hatası gözlendi. İzole yerel kopya ilk oturumda iki dilde önizleme verdi. Masaüstü tam sayfa kaydı UnexGıda Kitaplık klasörüne kaydedildi. Sabit menü, tam sayfa yakalamasında kaydırma konumunda görünüyor. İngilizce 390 px görünüm Chrome’da gözlemlendi ve ayrı PNG dosyasının kaydı açık kaldı. İzole sunucuyu yeniden başlatma işlemi otomatik incelemede telemetri çıkışı belirsizliği nedeniyle reddedildi.
- Hakkımızda için görsel kullanıcı onayı bekleniyor.

## 23 Aralık 2026 — Ana sayfa standardının alt sayfalara uygulanması

- Onaylı ana sayfa, UNEX GIDA'nın ortak tasarım standardıdır. Toru Un, mevcut görsel akış ve gezinme için referanstır.
- Ana sayfanın kapsül menüsü ve altbilgisi tüm rotalarda ortak kullanılıyor. Mevcut menü hedefleri, dil eşleşmeleri, teklif sihirbazı, görüşme ve iletişim akışları korunuyor.
- Ortak PageHero bileşenine ana sayfanın büyük fotoğraf, Caveat başlık ve düğme stili uygulandı. Türkçe ve İngilizce Hakkımızda aynı bileşeni, ana sayfadaki tesis fotoğrafını ve ortak krem/lacivert içerik düzenini kullanıyor.
- Chrome'da ana sayfa, Hakkımızda, Kalitemiz, Ürünlerimiz, ürün detayı, İhracat, Katalog, İletişim ve Görüşme Planla açıldı. Hakkımızda'nın 390 px İngilizce görünümünde yatay taşma ölçülmedi. Hikâye bağlantısı ve İngilizceden Türkçeye eşdeğer rota geçişi doğrulandı.
- Kullanıcıya yerel önizleme sunuldu. Canlı yayın işlemi yapılmadı.

### Kurumsal / İhracat

- TR ve EN sayfalarında ihracat ağı, üretim ve paketleme, altı ürün, sertifikalar, teklif ve görüşme akışı düzenlendi. Mevcut harita korundu. Yeni rota veya ülke eklenmedi.
- UNEX arşivinden paketleme hattı ve altı stüdyo ürün fotoğrafı WebP olarak hazırlandı. Orijinal dosyalar değişmedi.
- Yerel Chrome kontrolünde Türkçe masaüstü ve İngilizce mobil sayfalar açıldı. İngilizce teklif sihirbazı ilk adıma kadar denendi. Gönderim yapılmadı. TypeScript ve ESLint sonuçları doğrulanamadı.
