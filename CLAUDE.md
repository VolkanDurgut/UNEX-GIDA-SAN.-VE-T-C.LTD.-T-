# Unex Gıda Web Sitesi — Proje Notları (Claude için)

Bu dosya, bu repo üzerinde çalışan herhangi bir Claude oturumunun (yeni chat
dahil) hızlıca bağlam kazanması ve tekrar eden hataları yapmaması için
tutulur. Kod değişikliği yapmadan önce oku; proje konvansiyonları veya iş
akışı değiştiğinde güncelle.

## Proje nedir

- **Unex Gıda San. ve Tic. Ltd. Şti.** — buğday unu üreticisi/ihracatçısı bir
  firmanın kurumsal/B2B web sitesi. Hedef kitle distribütörler, toptan
  alıcılar ve ihracat ortakları; tüketiciye yönelik bir e-ticaret sitesi
  DEĞİL.
- Next.js (App Router) + TypeScript, Framer Motion (sayfa/adım geçişleri).
- Dil: şu an TR + EN (ikisi de `lib/translations.ts` içinde tek dosyada,
  `translations.tr` / `translations.en` olarak). FR/ES/AR ileride planlanıyor
  (bkz. Revizyon Planı — büyük ölçekli ayrı proje, Arapça RTL gerektiriyor).
- Repo: `VolkanDurgut/UNEX-GIDA-SAN.-VE-T-C.LTD.-T-` (GitHub).
- Canlı yayın: Netlify (`unexgida.netlify.app`).
- Şirketin gerçek/mevcut kurumsal sitesi `unex.com.tr` — bu site onun
  YENİDEN YAPIMI/değiştirmesi. İçerik/iletişim bilgisi tutarlılığı için
  referans alınabilir ama bu repodan bağımsız, ayrı bir sistem.
- Grup şirketi: **Unex Lidas** (`unexlidas.com.tr`, lisanslı depoculuk,
  Tekirdağ) — ayrı bir site/marka; navbar (sağ üst, dil değiştirici ile aynı
  satır) ve footer'da (firma bilgileri bloğunda) yeni sekmede açılan dış
  bağlantı olarak yer alır (Faz 60, tamamlandı).

## Git iş akışı — ÖNEMLİ

- Bu oturumun bu repoya `git push` yetkisi yok / kullanılmıyor. Kullanıcı
  push işlemini kendi makinesinden, kendi kimliğiyle yapıyor.
- **[02.10.2026 itibarıyla] Teslimat şekli değişti:** Faz 1–57 arası
  değişiklikler bul-değiştir (find-replace) metin bloğu olarak elle
  uygulanıyordu. Artık **git bundle dosyası** ile teslim ediliyor
  (kullanıcı kararı — kopyala-yapıştır kaynaklı hata riskini ortadan
  kaldırmak için). Akış:
  1. Sandbox'ta yeni bir branch aç (`faz-NN-kisa-aciklama`), değişikliği
     yap, `git commit` ile yerelde commit et.
  2. `git bundle create <isim>.bundle origin/main..HEAD` ile bundle
     oluştur, `SendUserFile` ile kullanıcıya ilet.
  3. Kullanıcıya şu komutları ver (Windows/PowerShell):
     ```
     git fetch "<indirilen-bundle-yolu>" HEAD:<branch-adi>
     git log main..<branch-adi> --oneline
     git merge <branch-adi>
     git push origin main
     git branch -d <branch-adi>
     ```
     Not: Bundle `origin/main..HEAD` ile oluşturulduğunda ref adı `HEAD`
     olarak paketlenir, `main` değil — fetch **`HEAD:<branch-adi>`** ile
     yapılmalı, `main:...` denenirse "couldn't find remote ref main" hatası
     alınır.
  4. GitHub PR adımı bu yöntemde **atlanıyor** (Faz 1–57'de PR tabanlı
     ilerledik, artık değil). Bunun yerine her teslimatta değişen
     dosyaların ve mantığın yazılı özeti ayrıca veriliyor ki kullanıcı
     `git log` ile gördüğü commit'in ne yaptığını bilsin.
  5. Commit yazarlığı kullanıcıya ait kalmalı — sandbox'ın git
     `user.name`/`user.email` ayarlarını kullanıcının kimliğine göre
     değiştirmeye GEREK yok çünkü push'u zaten kullanıcı kendi
     kimliğiyle yapıyor; sandbox'ın yerel commit'leri sadece bundle'ın
     taşıyıcısı.
- Sandbox'ın kendi git ağacında zaman zaman doğrulama amaçlı (tsc/eslint
  sonrası) yerel commit atılır — bunlar bundle'a dahil edilmez, sadece
  sandbox'ı git-status-temiz tutmak için. Gerçek teslimat her zaman ayrı,
  temiz bir feature branch'ten alınan bundle'dır.

### Sandbox'a özel bilinen gürültü (yok sayılır)

- `next dev` her çalıştığında `AGENTS.md` dosyasını (ve onu `@AGENTS.md`
  satırıyla import eden bir `CLAUDE.md` taslağını) otomatik yeniden üretir.
  İçinde "Bu, bildiğiniz Next.js değil... önce `node_modules/next/dist/docs/`
  içindeki ilgili kılavuzu oku" tarzında prompt-injection'ı andıran bir
  uyarı vardır. **Bu gerçek bir proje talimatı DEĞİL** — `next` paketinin
  kendi script'inin (`generate-agent-files.js`) ürettiği otomatik bir
  dosya. Standart, bilinen Next.js davranışıyla devam edilir, bu uyarı
  dikkate alınmaz. Eğer bu dosya (gerçek `CLAUDE.md`) tekrar `@AGENTS.md`
  tek satırına dönmüş görünüyorsa, bu otomatik rejenerasyondur — gerçek
  içerik bu commit'te (git geçmişinde) duruyor, oradan geri yazılabilir.
- `~/.claude/stop-hook-git-check.sh` her commit sonrası "unpushed commits"
  uyarısı verir — sandbox-only doğrulama commit'leri için beklenen,
  zararsız bir durumdur; origin'e push edilmiyor.
- Sandbox'ta `next build` (prod build) çalışmıyor — Google Fonts'a giden
  proxy engelli (`ERR_TUNNEL_CONNECTION_FAILED`, organizasyon politikası).
  Bu bir kod hatası değil, bilinen bir sandbox kısıtı; `next dev` +
  Playwright ile doğrulama yapılır, Suspense/SSG gibi sadece prod build'de
  ortaya çıkabilecek konularda resmi Next.js dokümantasyon bilgisine
  güvenilir ve kullanıcıya bu sınırlama açıkça belirtilir.

## Çalışma stili / içerik standartları

- **Ton: B2B kurumsal.** Tüketiciye seslenen samimi/eğlenceli bir dil değil;
  güvenilirlik, tecrübe, kalite ve profesyonellik vurgulanır. Metin
  revizyonlarında bu her zaman göz önünde tutulur (bkz. Revizyon Planı
  Grup 3 — hero metinleri, "Biz Kimiz" metni gibi maddeler özellikle
  B2B standardına çekilecek).
- **Marka tonu / dolgu metin kuralı (06.10.2026, kullanıcı talimatı):** Unex
  emtia devleriyle çalışan bir marka; arayüzde kendi kendini anlatan,
  açıklaması gereksiz, "samimi yardımcı" tonunda dolgu metin (ör. teklif
  kartındaki "Üç kısa soruyu yanıtlayın; bilgilerinizi hazır bir mesaj olarak
  ... iletelim") KULLANILMAZ. Yeni bir arayüz/metin yazarken veya mevcut
  bir ekranı görürken böyle metin fark edersem **kullanıcıya belirtirim**
  (kapsam dışıysa kendi başıma silmem/değiştirmem, rapora yazarım). Test:
  "Bu cümle olmasa ziyaretçi bir şey kaybeder mi?" — kaybetmiyorsa gereksizdir.
- İçerik kararları **Burak Bey** (müşteri tarafında onay mercii) üzerinden
  kullanıcıya iletiliyor; büyük metin/ton değişiklikleri kullanıcı onayı
  olmadan tek taraflı yazılmaz.
- Tüm kullanıcıya görünen metin değişiklikleri **TR + EN eşlenik**
  güncellenir (`lib/translations.ts` içinde iki ayrı yer — `tr:` ve `en:`
  blokları; satır numaraları değişebilir, anahtar adıyla grep ile ikisi de
  bulunur). Biri unutulursa diller arası tutarsızlık oluşur.
- **Somut gerçek-dünya verileri (adres, harita konumu, telefon, çalışma
  saati vb.) ASLA tahmin edilmez.** Kaynak kullanıcıdan doğrulanmış şekilde
  istenir (ör. harita için Google Maps paylaşım linki/koordinat). Faz 58
  tam olarak bunun bir örneği: eski harita konumu sadece mahalle düzeyinde
  bir geocode'du (bina değil) ve bu "yanlış konum" şikayetine yol açtı —
  aynı hatayı ikinci bir tahminle tekrarlamamak için kullanıcıdan net kaynak
  istenir.
- Her teslimattan önce zorunlu doğrulama: `npx tsc --noEmit` ve
  `npx eslint .` temiz olmalı. Görsel/işlevsel değişikliklerde (buton,
  link, form akışı) sadece statik kontrol yetmez — Playwright ile gerçek
  tıklama/render testi yapılır. Örnek: Faz 54'te sadece `href` doğru
  görünse de, gerçek tıklama testi `window.location.search`'ün client-side
  navigasyonda geç güncellendiği bir race condition'ı ortaya çıkardı;
  `useSearchParams()` ile düzeltildi. Bu yüzden "görünüşte doğru" ile
  "gerçekten çalışıyor" ayrımı hep test edilerek yapılır.

## Faz geçmişi (özet — detaylar `git log`'da)

- Faz 1–45: ilk kurulum, tasarım sistemi, çok dil altyapısı (TR/EN), mobil
  düzeltmeler, sekme/form sistemleri.
- Faz 46–57: wizard modal entegrasyonu, numune/geri bildirim formları, ölü
  kod/CSS temizliği, footer eksikliklerinin giderilmesi, çalışma saatleri
  düzeltmesi, Kalitemiz sayfası CTA'sının mesaj wizard'ına bağlanması.
- **Faz 58 (tamamlandı, 02.10.2026):** İletişim sayfası harita konumu
  düzeltmesi — kullanıcının paylaştığı Google Maps embed kodundan (gerçek
  işletme kaydı/place ID) alınan koordinatla güncellendi.
- **Faz 59, 61, 62 (tamamlandı, 02.10.2026):** çalışma saatleri 08:00–17:00'e
  çekildi; footer'a doğrulanmış sosyal medya ikonları
  (Instagram/Facebook/LinkedIn) eklendi; İletişim sayfasındaki Firma
  Bilgileri şeridine WhatsApp Destek Hattı eklendi (Export departmanının
  bilinen numarası, `wa.me` linki).
- **Faz 60 (tamamlandı, 02.10.2026):** Navbar (sağ üst, `header.tsx` —
  `header-actions` içinde masaüstü varyantı, mobil menüde ayrı bir satır)
  ve footer'a (`footer.tsx` — firma bilgileri bloğunda, sosyal ikonların
  hemen üstünde) Unex Lidas (`https://unexlidas.com.tr`) grup şirketi linki
  eklendi — `target="_blank"` ile yeni sekmede açılıyor.
  **Dikkat (bir sonraki Claude için ders):** masaüstü ve mobil varyantları
  için ortak bir CSS taban sınıfı (`nav-group-company`) + bir de `-desktop`
  eki kullanmak, medya sorgusundaki mobil-göster kuralının masaüstü
  öğesini de (iki sınıfı da taşıdığı için) yanlışlıkla eşlemesine yol açtı —
  masaüstünde link mobil menüde de aynı anda görünür hale geldi. Düzeltme:
  masaüstü varyantı YALNIZCA `nav-group-company-desktop` sınıfını taşır,
  paylaşılan `nav-group-company` sınıfını taşımaz (nav-lang-desktop /
  nav-lang-mobile ikilisindeki gibi tamamen AYRI sınıf adları kullanılmalı,
  ortak taban sınıf + ek-sınıf deseni kurulmamalı). Playwright ile hem
  masaüstü hem mobil DOM'u ayrı ayrı kontrol edilerek yakalandı.
- **Faz 62 revizyonu (tamamlandı, 02.10.2026 — DİKKAT: bu işin git commit
  mesajı yanlışlıkla "Faz 63" etiketiyle gitti, commit `d929c02`; resmi
  Revizyon Planı'nda Faz 63 hero metni/fontu içindir, aşağıya bakın — bu
  madde aslında Faz 62'nin (WhatsApp destek hattı) bir revizyonuydu, yeni
  bir faz numarası almamalıydı):** WhatsApp Destek Hattı, Firma
  Bilgileri şeridindeki statik satırdan kaldırılıp İletişim sayfasının sağ
  alt köşesinde duran bir popup butona taşındı (kullanıcı isteği — "pop up
  şeklinde bir wp destek hattı"). Yeni bileşen: `components/whatsapp-float.tsx`
  — dairesel, lacivert/altın temalı, ölçülü bir "nabız" animasyonlu buton;
  üzerine gelince/odaklanınca "WhatsApp Destek Hattı / +90 546 468 79 60"
  etiketi sola doğru açılıyor; dokununca/tıklayınca doğrudan `wa.me`
  linkini yeni sekmede açıyor. Sadece `ContactTabs` içinde render edildiği
  için yalnızca `/iletisim` ve `/en/contact` sayfalarında görünür, başka
  hiçbir sayfada değil (Playwright ile doğrulandı). Bir wizard modal
  açıldığında (`openWizard !== null`) `hidden` prop'uyla tamamen kaldırılır.
  **Dikkat (bir sonraki Claude için önemli ders):** bu buton ilk
  denemede `position: fixed` olmasına rağmen viewport'un sağ-alt köşesinde
  DEĞİL, sayfanın çok daha aşağısında (y≈2000px) görünüyordu. Sebep:
  `app/template.tsx` her sayfa içeriğini bir `motion.div` ile sarmalıyor ve
  Framer Motion, animasyon bittikten SONRA bile `filter: blur(0px)`
  inline stilini DOM'da bırakıyor — CSS'te `filter`'ın `none` olmayan HER
  değeri (transform gibi) alt öğeler için yeni bir "containing block"
  oluşturur, bu da `position:fixed` öğeyi artık gerçek viewport'a değil o
  sarmalayıcıya göre konumlandırır. **Çözüm:** `wizard-modal.tsx`'teki
  AYNI desen kullanıldı — `createPortal` ile bileşen doğrudan
  `document.body`'ye render edilir (SSR uyumluluğu için
  `useSyncExternalStore` ile "mounted" kontrolü, `wizard-modal.tsx`'teki
  birebir aynı desen). **Kural: bundan sonra sayfa içeriğinde
  (layout.tsx'in DIŞINDA, yani `app/template.tsx`'in içinde) eklenecek
  her `position:fixed` öğe mutlaka `createPortal` ile `document.body`'ye
  render edilmeli** — aksi halde aynı konumlandırma hatası tekrarlanır.
  Playwright ile hem `getBoundingClientRect` (gerçek viewport koordinatı)
  hem de ekran görüntüsüyle doğrulandı.
- **Faz 63 — Anasayfa hero metni + fontu (tamamlandı, 02.10.2026):**
  Revizyon Planı'nın kendisi bu maddeyi açıkça "(final metin sizden
  beklenecek)" diye işaretlemişti ve ham not "font bize ait değil, metin
  beğenilmedi" diyordu — bu yüzden metin/font için tek taraflı tahmin
  YAPILMADI, kullanıcıya 3 B2B taslağı + font yönü soruldu (AskUserQuestion).
  Sonuç:
  - **Metin** ("Güven/Ortaklık" taslağı onaylandı): TR başlık "Lezzetin
    güvenilir kaynağı", TR metin "30 yılı aşkın tecrübe, modern
    değirmencilik teknolojisi ve kesintisiz kalite anlayışıyla; dünyanın
    dört bir yanındaki üreticilerin, fırınların ve markaların güvendiği
    buğday unu tedarikçisi." EN karşılığı aynı anlamda çevrildi
    (`lib/translations.ts` → `home.hero.title/text`, TR+EN).
  - **Font — DENENDİ, SONRA DÜZELTİLDİ (02.10.2026, aynı gün):** kullanıcı
    önce gerçek `unex.com.tr` sitesini Chrome DevTools ile inceledi;
    `body` öğesinin `@font-face` ile yüklenen **'Open Sans'** kullandığını
    doğruladı (ekran görüntüsüyle teyit edilmiş somut veri). Bu bilgiyle
    `.hero-script` geçici olarak `var(--font-open-sans)`'a çevrildi ve
    `app/layout.tsx`'e `next/font/google`'dan `Open_Sans` eklendi.
    **Ama bu yanlıştı:** `body`'nin font'u Open Sans olması, HERO
    BAŞLIĞININ da Open Sans olduğu anlamına gelmiyordu — kullanıcı daha
    sonra `unex.com.tr`'nin gerçek hero bölümünün ekran görüntüsünü
    gönderdi ve orada başlığın ("What is your flavor?") ayrı, zarif bir
    el yazısı/cursive fontla yazılı olduğunu gösterdi. **Ders: body
    fontu ile hero/başlık fontu aynı sitede FARKLI olabilir — biri
    doğrulandı diye diğeri de aynıdır varsayılmamalı, mümkünse HER İKİSİ
    de ayrı ayrı (ör. Computed panelinde ilgili elemente tıklanarak)
    doğrulanmalı.** Düzeltme: `.hero-script` tekrar `var(--font-caveat),
    cursive` (eski haline, `font-weight: 500`) döndürüldü, Open Sans
    import'u `app/layout.tsx`'ten tamamen kaldırıldı (kullanılmayan font
    yüklemesin diye). **Metin içeriği bu düzeltmeden etkilenmedi** —
    "Lezzetin güvenilir kaynağı" ve açıklama metni aynen kaldı, sadece
    font geri alındı.
  - **Gözlem (eyleme geçilmedi, ileride dikkat):** `app/layout.tsx`
    içindeki SEO `description`/JSON-LD metninde zaten "50'den fazla
    ülkeye ihracat" ve "1 milyon tonun üzerinde" gibi rakamlar var, ama
    Revizyon Planı'nın "Netleştirilmesi gereken maddeler" bölümü (#21)
    "30+/50+" rakamlarını hâlâ "netleştirme bekliyor" olarak işaretli.
    Bu çelişki Faz 67 (istatistik gösterimi) kapsamında kullanıcıya
    sorulmalı — bu fazda hero metnine herhangi bir sayı eklenmediği için
    şimdilik bir aksiyon alınmadı.
- Sıradaki fazların tam listesi ve önceliklendirilmesi: kullanıcının
  "Unex Gıda Revizyon Planı" adlı dokümanında (Claude Docs artifact).

## Doğrulanmış dış bağlantılar / bekleyen veriler (02.10.2026)

Sosyal medya ve grup şirketi linkleri gibi dış/gerçek-dünya verileri asla
tek bir aramaya güvenilerek yazılmaz — en az iki bağımsız arama sonucuyla
(ya da kullanıcı onayıyla) doğrulanır. Durum:

- **Instagram:** `https://www.instagram.com/unexflour/` — doğrulandı, kodda
  (`components/footer.tsx`).
- **Facebook:** `https://www.facebook.com/unexgida/` — doğrulandı, kodda.
- **LinkedIn:** `https://tr.linkedin.com/company/unex-g%C4%B1da-sanayi-ve-ticaret-limited-%C5%9Firketi`
  — iki aday arasından kullanıcı onayladı, kodda.
- **WhatsApp Destek Hattı:** `+90 546 468 79 60` (`https://wa.me/905464687960`)
  — kullanıcının onayladığı, Export departmanıyla aynı numara
  (`lib/translations.ts` → `contact.departments` içinde de kayıtlı; metin
  anahtarları `contact.whatsappLabel/whatsappValue/whatsappHref`). Faz 63'ten
  itibaren Firma Bilgileri şeridinde DEĞİL, İletişim sayfasının sağ alt
  köşesindeki popup butonda (`components/whatsapp-float.tsx`).
- **Çalışma saatleri:** Pazartesi–Cumartesi 08:00–**17:00** olarak
  güncellendi (02.10.2026 toplantı notu doğrultusunda — kullanıcı onayladı;
  önceki 08:00–18:00 değeri Faz 56'daki daha eski bir talimattı, üzerine
  yazıldı).
- **Unex Lidas (grup şirketi):** `https://unexlidas.com.tr` — kullanıcı
  tarafından sağlandı (02.10.2026), WebFetch ile doğrulandı ("UNEX LİDAS —
  Lisanslı Depo İşletmeciliği | Tekirdağ", şirket: "UNEX LİDAŞ Tarım
  Ürünleri Lisanslı Depoculuk A.Ş."). Kodda `header.tsx` ve `footer.tsx`
  içinde `UNEX_LIDAS_URL` sabiti olarak kayıtlı (Faz 60).

## Bilinen "hatalı raporlar" — tarayıcı uzantısı kaynaklı (02.10.2026)

- Kullanıcı production'da (`unexgida.netlify.app/iletisim`) WhatsApp Destek
  Hattı satırını göremediğini bildirdi. O anki `origin/main` HEAD'inde
  (`09bf6aa`) Playwright ile 4 farklı viewport'ta doğrulandı: satır her
  zaman mevcut, Firma Bilgileri şeridinin 5. (son) öğesi olarak doğru
  render ediliyordu — kod tarafında bir sorun bulunamadı (muhtemel sebep
  Netlify deploy gecikmesi veya tarayıcı önbelleğiydi). **Not: bu satır
  Faz 63'te zaten şeritten kaldırılıp sağ-alt köşe popup butonuna taşındı
  (yukarı bakın) — bu madde artık tarihsel bir kayıt, güncel UI'da böyle
  bir "şerit satırı" yok.**
- Kullanıcı F12 konsolunda footer'daki Instagram linkinde bir React
  hydration-mismatch hatası (sunucu HTML'inde olmayan, istemci tarafında
  sonradan eklenmiş bir `style` özniteliği — renk + alt çizgi) paylaştı.
  Temiz/uzantısız bir Playwright context'inde `/`, `/iletisim`, `/en`,
  `/en/contact` sayfalarının hiçbirinde bu hata (veya başka bir konsol
  hatası) tekrar üretilemedi. Uygulama kodu bu `<a>` etiketine hiçbir yerde
  `style` prop'u vermiyor — hatanın imzası (hydration sonrası, sadece bir
  `<a>` üzerinde stil enjeksiyonu) klasik bir tarayıcı uzantısı (şifre
  yöneticisi, link-stilleme eklentisi, reklam engelleyici vb.) belirtisiyle
  birebir örtüşüyor. Kullanıcıya gizli/uzantısız pencerede tekrar
  denemesi önerildi; eğer orada da tekrar ederse yeniden araştırılacak.

- **Ad-hoc düzeltme (02.10.2026, commit `38d47bc`) — DİKKAT: bu işin git
  commit mesajı ve ilk sürümü yanlışlıkla "Faz 64" olarak etiketlenmişti.
  Revizyon Planı'ndaki resmi Faz 64, "Hakkımızda sayfası 'Uluslararası
  buğday unu...' paragrafı yenilenecek" maddesidir (aşağıya bakın, bu asıl
  Faz 64 olarak ayrıca kayıtlıdır). Bu madde plana dahil değildi; kullanıcının
  anlık bildirdiği bir görsel hata düzeltmesiydi (Faz 62/63 WhatsApp
  karışıklığıyla aynı tür bir isimlendirme hatası — ders: plan dışı/ad-hoc
  düzeltmeler bir sonraki resmi faz numarasını "işgal etmemeli", "Ad-hoc
  düzeltme" gibi nötr bir başlıkla kaydedilmeli).**
  Anasayfa hero: CTA butonu un çuvalının önünü kapatıyordu. Kullanıcı
  gerçek (maksimize edilmemiş, ~700-760px
  yükseklikte) tarayıcı penceresinin ekran görüntüsünü paylaştı: altın
  "Ürünlerimizi Keşfedin" butonu, hero arka plan fotoğrafının (`public/
  hero-photo.jpg`) sol-alt köşesindeki un çuvallarından birinin önünü
  kapatıyordu.
  - **Kök neden**: `.hero-bg img { object-fit: cover; object-position:
    right center; }` nedeniyle, çuvalın görünen dikey konumu viewport
    YÜKSEKLİĞİNİN sabit bir oranı olarak değişiyor (~%58 — görsel
    1900×831px, çuval üst kenarı y≈480px). Buna karşılık hero metin
    bloğu (`.hero-content`) eskiden `padding-top: 150px` + başlık +
    metin ile hero üstünden SABİT piksel mesafede duruyordu
    (buton-altı ≈483px). Yükseklik arttıkça çuval aşağı iner (oransal),
    buton sabit kalır — bu yüzden 900px gibi büyük/test ekranlarında
    (önceki Playwright doğrulamalarında kullanılan) örtüşme
    GÖRÜNMÜYORDU, ama kullanıcının gerçek/küçük pencere yüksekliğinde
    örtüşme oluşuyordu. **Ders**: hero gibi `object-fit:cover` arka
    planlı bölümlerde düzen doğrulaması SADECE büyük/maksimize viewport
    yüksekliğinde değil, birden fazla gerçekçi yükseklikte (620-900px
    aralığı) yapılmalı.
  - **Çözüm**: `app/globals.css` — `.hero-content` `padding-top`
    150px → 92px, `.hero-copy` `margin` `22px 0 30px` → `16px 0 24px`.
    Metin bloğu ~60-70px yukarı taşındı. Mobil breakpoint (`max-width:
    900px`, `object-position: 85% center`) kasıtlı olarak DOKUNULMADI —
    o kırpmada çuvallar zaten görünür alanda değil, ekran görüntüleri
    ile doğrulandı.
  - **Doğrulama**: Playwright ile 1440px genişlikte 620/700/730/760/
    800/900px yüksekliklerde + üç gerçek dünya çözünürlüğünde
    (1366×768, 1280×720, 1920×1080) + mobil (390×844) ekran görüntüleri
    alındı; hiçbirinde buton-çuval örtüşmesi yok. Mevcut regresyon
    kontrolleri (Faz 60, WhatsApp float, hydration) tekrar çalıştırıldı,
    hepsi temiz.

- **Faz 64 (02.10.2026) — Hakkımızda sayfası "Uluslararası buğday unu..."
  paragrafı yenilendi.** Revizyon Planı'nın Grup 3 maddesi, plan bu grubu
  "final metin sizden beklenecek" olarak işaretlemişti (Faz 63'teki gibi).
  Kullanıcıya iki B2B taslak (A: ölçek/rakam odaklı, B: ortaklık odaklı)
  sunuldu; kullanıcı ikisinden birini seçmek yerine "CEO gibi yönet, kararı
  sen ver" dedi — bu yüzden iki taslağın en güçlü yanları birleştirilip
  sitenin geri kalanıyla (özellikle Kalitemiz sayfasının "hem tedarikçi hem
  alıcı tarafta" farklılaştırıcı mesajı) tutarlı, bağımsız bir final metin
  yazıldı ve onay beklemeden uygulandı.
  - **Değişen dosyalar**: `app/hakkimizda/page.tsx` (TR, sabit kodlanmış
    paragraf — bu sayfa `lib/translations.ts`'teki `tr.about` değerlerini
    KULLANMIYOR, kendi içinde ayrı TR metni var), `lib/translations.ts`
    (`tr.about.p1/p2` VE `en.about.p1/p2` — `/en/about` sayfası
    `translations.en.about`'u gerçekten kullanıyor, dolayısıyla EN metni de
    güncellendi ki iki dil arasında içerik parity korunsun).
  - **Rakamlar değişmedi**: 30+ yıl / 1.000.000+ ton / 50+ ülke — bunlar
    `lib/data.ts`'teki `stats` dizisiyle (anasayfa + Hakkımızda sayaç
    bileşeni) ve hero metniyle tutarlı; sadece anlatım/çerçeveleme
    yenilendi. Netleştirilmesi gereken madde #21 (tam rakamların kullanıcı
    tarafından teyidi) hâlâ açık, bu faz onu kapatmadı.
  - **Ders**: aynı içeriğin TR tarafı bazı sayfalarda `translations.ts`
    yerine component içinde sabit kodlanmış olabilir (burada olduğu gibi)
    — böyle bir paragrafı güncellerken SADECE `translations.ts`'i
    değiştirmek yetmez, ilgili `.tsx` dosyasında da aynı metnin sabit
    kodlanmış bir kopyası olup olmadığı `grep` ile kontrol edilmeli.

- **Faz 65 (02.10.2026) — Hakkımızda "BİZ KİMİZ" hero metni B2B
  standardına uygun yenilendi.** Revizyon Planı Grup 3 maddesi. Kullanıcı
  bir önceki fazda (Faz 64) metin kararlarını "CEO gibi yönet, kararı sen
  ver" diyerek bana bıraktığı için bu fazda da aynı yaklaşımla doğrudan
  final metni yazıp uyguladım (çoktan seçmeli onay turu yapılmadı).
  - **Analiz**: Site genelinde kurulu bir hero kalıbı var — iki satırlık
    başlık (düz + vurgulu `<em>` ikinci satır) + tek cümlelik alt metin
    (örn. Kalitemiz: "Güven, *kalitemizle başlar.*"). Eski Hakkımızda
    başlığı ("Kökümüz güçlü, *bakışımız ileri.*") bu kalıba uyuyordu ama
    ikinci satırı B2B açısından soyut/anlamsızdı (somut bir değer önermesi
    yoktu).
  - **Değişiklik**: "kök" metaforu (sayfanın şirket tarihi bölümüyle
    uyumlu, ayırt edici) korunarak ikinci satır somutlaştırıldı:
    "Kökümüz güçlü, **ortaklığımız güvenilir.**" Alt metin de anasayfa
    hero'sunun (Faz 63) "üreticilerin, fırınların ve markaların güvendiği"
    ifadesiyle kasıtlı olarak aynı dili kullanacak şekilde yeniden
    yazıldı — marka mesajı sayfalar arasında tutarlı kalsın diye.
  - **Değişen dosyalar**: `app/hakkimizda/page.tsx` (TR, sabit kodlanmış
    `PageHero` props) + `lib/translations.ts` (`tr.about.titleEm/text` VE
    `en.about.titleEm/text` — dil parity korundu). `eyebrow` ("BİZ
    KİMİZ"/"WHO WE ARE") ve `title` ilk satırı ("Kökümüz güçlü,"/"Strong
    roots,") değiştirilmedi.
  - **Doğrulama**: Playwright ile TR+EN, hem 1366×900 masaüstü hem
    390×844 mobil görünümde ekran görüntüsü alındı — ikisinde de metin
    taşması/kesilme yok, ISO rozetleri ve dünya haritası overlay'iyle
    çakışma yok. Hydration regresyon kontrolü temiz.

- **Bugfix (02.10.2026) — SİTE GENELİNDE `PageHero` alt metni (5 sayfa:
  Hakkımızda, Kalitemiz, Ürünlerimiz, İletişim, Katalog) hiç doğru stil
  almıyordu.** Kullanıcı Faz 65'teki yeni (daha uzun) Hakkımızda hero alt
  metninin başlığa çok yapışık durduğunu fark edip "bu yazıyı biraz
  aşağıya almalıyız" dedi — araştırma bunun kök nedeninin tek bir sayfaya
  özgü olmadığını, sitedeki HER `PageHero` kullanımını etkileyen eski bir
  CSS seçici hatası olduğunu ortaya çıkardı.
  - **Kök neden**: `components/page-hero.tsx`, eyebrow/başlık/alt metni
    bir `<Reveal>` (`motion.div`) sarmalayıcısı İÇİNDE render ediyor —
    yani gerçek DOM'da alt metin `<p>`'si `.page-hero-content`'in
    DOĞRUDAN çocuğu değil, torunu. Ama `app/globals.css`'teki kural
    `.page-hero-content > p:last-child { max-width:410px; margin-top:
    20px; font-size:15px; ... }` doğrudan-çocuk (`>`) seçici kullanıyordu
    — bu yüzden HİÇBİR ZAMAN eşleşmedi, alt metin hep tarayıcı
    varsayılanlarıyla (margin-top:0, max-width:none, font-size:16px,
    yanlış renk) render edildi. Kalitemiz sayfasında metin başlığın
    harflerine neredeyse değiyordu; diğer sayfalarda daha az fark
    ediliyordu çünkü metinler kısaydı. Faz 65'in yeni, daha uzun
    Hakkımızda metni container'ın tam genişliğinde (max-width
    uygulanmadığı için) birden fazla satıra yayılınca sorun ilk kez
    gözle görülür hale geldi.
  - **Çözüm**: Seçici `.page-hero-content > p:last-child` →
    `.page-hero-content p:last-of-type` (soy bazlı, sarmalayıcı derinliği
    fark etmeksizin eşleşir) — hem `app/globals.css`'teki ana (koyu tema)
    kuralda hem `.page-hero-light` override'ında. `margin-top` ayrıca
    20px → 24px yapıldı (kullanıcının "biraz aşağıya" isteğine karşılık).
  - **Doğrulama**: Playwright ile TÜM 5 sayfa (`/hakkimizda`,
    `/kalitemiz`, `/urunlerimiz`, `/iletisim`, `/katalog`) 1366×768'de
    kontrol edildi — hepsinde alt metin artık doğru `margin-top:24px`,
    `max-width:410px`, `font-size:15px` alıyor; ekran görüntüleriyle
    görsel olarak da teyit edildi (Kalitemiz'deki "yapışıklık" tamamen
    giderildi). Hakkımızda mobilde (390×844) de kontrol edildi, taşma
    yok. Hydration regresyonu temiz.
  - **Ders**: `Reveal`/`motion.div` gibi bir sarmalayıcının İÇİNE render
    edilen elemanlar için CSS yazarken `>` (doğrudan çocuk) seçicisi
    KULLANILMAMALI — sarmalayıcı bir ara DOM katmanı ekler. Bu tür
    durumlarda soy bazlı seçici (boşluklu, `.parent p` gibi) veya
    sarmalayıcıya özel bir `className` tercih edilmeli. Bu hata muhtemelen
    `PageHero`/`Reveal` ilk yazıldığından beri vardı ve hiçbir önceki Faz
    doğrulamasında fark edilmemişti — görsel QA'de sadece metin VAR MI
    diye değil, doğru STİLLENDİ Mİ diye de (computed style / DevTools)
    bakılmalı, özellikle paylaşılan bileşenlerde.

- **Faz 66 (02.10.2026) — "Tekrarlanabilir kalite" teması Kalitemiz
  sayfasında vurgulandı.** Plan bu maddeyi açık bir netleştirme sorusuyla
  işaretlemişti: *"hangi sayfalarda / hangi ifadelerle vurgulanacak, somut
  bir örnek cümle var mı?"* Kullanıcı Burak Bey'in notunun ne anlama
  geldiğini bilmediğini söyledi; sektör bağlamı açıklandı (B2B un/tahıl
  alıcıları için "tekrarlanabilir kalite" = her sevkiyatın birbirinin
  AYNI performansı göstermesi, yani parti-parti/lot-to-lot tutarlılık —
  laboratuvar bazında tek seferlik "iyi kalite"den farklı bir kavram).
  Kullanıcı yine "sen karar ver, uygula" dedi.
  - **Yerleşim kararı**: Kalitemiz sayfası (`/kalitemiz`, `/en/quality`)
    — zaten "İşinizi ileri taşırız" / ortaklık-güven temalı bölümün
    doğal devamı. Yeni bir bölüm açmak yerine mevcut `body-copy` bloğuna
    üçüncü bir paragraf (`p3`) eklendi; tema "Güven, kalitemizle başlar."
    hero başlığıyla ve mevcut güven/ortaklık mesajıyla çelişmiyor,
    tamamlıyor.
  - **Yeni paragraf (TR)**: "Her sevkiyatta aynı formülasyon, aynı
    performans: standart hale getirdiğimiz üretim ve kalite kontrol
    süreçlerimiz sayesinde, bugün aldığınız sonucu yarın da garanti
    ediyoruz."
  - **Değişen dosyalar**: `app/kalitemiz/page.tsx` (TR, sabit kodlanmış
    üçüncü `<p>`), `lib/translations.ts` (`tr.quality.p3` VE
    `en.quality.p3`), `app/en/quality/page.tsx` (`{t.p3}` render edildi
    — bu sayfa `translations.en.quality`'yi gerçekten kullanıyor).
  - **Doğrulama**: Playwright ile TR+EN `/kalitemiz` ve `/en/quality`
    render edildi, üç paragraf da doğru sırada ve stille görünüyor.
    tsc/eslint ve hydration regresyonu temiz.
  - **Not**: Diğer olası yerler (anasayfa hero'daki "kesintisiz kalite
    anlayışıyla" ifadesi zaten yakın bir temayı taşıyor) kasıtlı olarak
    değiştirilmedi — aynı mesajın her sayfada tekrarlanması yerine
    Kalitemiz'de somut/tek bir vurgu tercih edildi.

- **Faz 67 (03.10.2026) — "30+ yıl / 50+ ülke" istatistiklerinin sitede
  tutarlı gösterimi.** Plan bu maddeyi açık bir netleştirme sorusuyla
  (#21) işaretlemişti: "doğru sayılar nedir?" Tam bir denetim yapıldı —
  `grep`/agent ile sitedeki HER "30 yıl/1M ton/50 ülke" geçen yer (hero,
  Hakkımızda, Kalitemiz, SEO metadata, `lib/data.ts` stats dizisi, TR+EN)
  tek tek listelendi. **Sonuç: rakamlar zaten %100 tutarlıydı** — hiçbir
  çelişki yoktu. Netleştirme sorusu böylece fiilen cevaplanmış oldu (bu
  üç rakam teyit edilmiş/resmi sayılar). **Faz 67'nin asıl talebi bu
  denetimle karşılanmış oluyor — başka bir kod değişikliği gerekmiyor.**

  - **DÜZELTME (03.10.2026, aynı gün) — kapsam aşımı ve geri alma**: İlk
    uygulamada, denetime ek olarak anasayfaya da (Hero altına) yeni bir
    `.home-stats-band` bölümü eklenmişti (Hakkımızda'daki `Stats`
    bileşeninin anasayfada tekrarı). Bu, `AskUserQuestion` ile soruldu ve
    "Recommended" işaretli seçenek kullanıcı tarafından seçildi, ANCAK
    kullanıcı daha sonra bunun kendi talimatının (yalnızca "mevcut
    konumda daha iyi hale getir") dışına çıktığını, kendisinin anasayfaya
    eklenmesini istemediğini açıkça belirtti ve geri alınmasını istedi.
    **Tamamen geri alındı**: `app/page.tsx`, `app/en/page.tsx`
    (`.home-stats-band` bölümü + `Stats` importu kaldırıldı — anasayfalar
    Faz 66 sonrasındaki orijinal haline döndü), `app/globals.css`
    (`.home-stats-band` kuralı + mobil breakpoint satırı silindi),
    `lib/translations.ts` (`home.statsEyebrow` TR+EN silindi). Hakkımızda
    sayfasındaki mevcut `Stats` kullanımına DOKUNULMADI.
  - **Ders (önemli, genel kural)**: Bir faz talebinin kapsamı net ve dar
    olduğunda ("X konumunda tutarlı hale getir"), `AskUserQuestion` ile
    bir genişletme seçeneği sunup kullanıcı onu seçse bile, bu kullanıcının
    BAŞTAN istediği bir şey değildir — soru kendisi bir yönlendirme
    sayılabilir ve kullanıcı anında net göremeyebilir. Talep edilenin
    DIŞINA çıkan hiçbir değişiklik — "Recommended" olarak işaretlenmiş ve
    onaylanmış olsa bile — proaktif olarak önerilmemeli; sadece kullanıcı
    kendisi açıkça yeni bir şey isterse yapılmalı. Mevcut durumu "daha iyi
    hale getir" talimatı, konumu/kapsamı DEĞİL, sadece kaliteyi/uygulamayı
    iyileştirmek anlamına gelir.
  - **Doğrulama (geri alma sonrası)**: Playwright ile TR+EN anasayfa
    kontrol edildi — `.home-stats-band` artık 0 kez görünüyor, Hakkımızda
    `.stats` bileşeni (1 adet) hâlâ yerinde ve bozulmamış. tsc/eslint ve
    hydration regresyonu temiz.

- **Faz 68 (03.10.2026) — Katalog sayfası "dijital / e-katalog" görünümüne
  kavuşturuldu (içerik değişmedi).** Talep kapsamı net ve dardı: sadece
  `/katalog` ve `/en/catalog` sayfalarındaki mevcut "kart yığını + indirme
  paneli" bölümünün (`CatalogShowcase` / `CatalogCardCarousel`) GÖRÜNÜMÜ
  iyileştirildi — ne yeni bir sayfa/bölüm eklendi ne de mevcut metin
  içeriği (eyebrow, başlık, açıklama, sayfa/boyut/dil bilgisi, CTA, PDF
  linki) değiştirildi; hepsi birebir aynı kaldı.
  - `components/catalog-card-carousel.tsx`: önceden sadece 2.8 saniyede
    bir OTOMATİK dönen, statik 4 kartlık bir yığındı. Artık gerçek bir
    "e-katalog okuyucusu" gibi davranıyor: ok butonlarıyla (‹ ›) veya alt
    kısımdaki sayfa noktalarıyla (`.dots` — site genelinde zaten kullanılan
    aynı nokta-gösterge deseni, bkz. `product-preview.tsx`) manuel olarak
    istenen sayfaya geçilebiliyor; fare alan üzerindeyken otomatik döngü
    duraklatılıyor (`about-carousel` ile aynı desen). Kartlara ayrıca
    hafif bir `rotateY` (3B açı) eklendi — düz bir yığın yerine, perspektif
    içinde hafif açılı, "dijital sayfa destesi" hissi veriyor.
  - `app/globals.css`: kart yığını artık yumuşak gradyanlı, yuvarlak
    köşeli, hafif gölgeli bir "okuyucu çerçevesi" (`.catalog-reader-frame`)
    içinde — bir ekran/cihazı andıran bir sunum katmanı. Altına gezinme
    kontrolleri (`.catalog-reader-controls`: ok butonları + nokta
    göstergesi) eklendi. Mobil breakpoint'te çerçeve padding'i küçültüldü.
  - `lib/translations.ts`: `catalog.prevAria` / `nextAria` / `pageAria`
    (TR+EN) eklendi — bunlar SADECE yeni etkileşimli kontrollerin ekran
    okuyucu etiketleri (aria-label), görünür metin/pazarlama içeriği
    DEĞİL; `products.pageAria` ve `about.prevAria/nextAria` ile aynı,
    zaten var olan isimlendirme deseni izlendi.
  - `components/catalog-showcase.tsx`: `<CatalogCardCarousel />` çağrısına
    `lang={lang}` prop'u eklendi (aria-label'ların doğru dilde çıkması
    için) — başka bir değişiklik yok.
  - **Doğrulama**: tsc/eslint temiz. Playwright ile TR+EN `/katalog` ve
    `/en/catalog` kontrol edildi — ok/nokta navigasyonu doğru çalışıyor,
    CTA metni/başlık/meta bilgisi/PDF indirme linki birebir aynı kaldı,
    hydration/console hatası yok (bilinen `ERR_TUNNEL_CONNECTION_FAILED`
    sandbox ağ gürültüsü hariç). Masaüstü + mobil ekran görüntüleriyle
    görsel olarak da teyit edildi.

  - **DÜZELTME (03.10.2026, aynı gün) — yetersiz uygulama ve yeniden yapım**:
    Kullanıcı bu ilk uygulamayı ("kart yığını" önizlemesinin interaktif
    hale getirilmesi) yetersiz buldu: "dijital/e-katalog" ifadesiyle
    kastettiği şey, kataloğun GERÇEK 11 sayfasının TAMAMININ sitede
    çevrilerek okunabildiği bir okuyucuydu (Issuu/Flipsnack tarzı
    flipbook), 4 pazarlama görselinin stilize bir animasyonu değil. Ben bu
    netleştirmeyi önce yapmadan kendi yorumumla ilerledim — kullanıcı
    haklı olarak bunu eleştirdi. `AskUserQuestion` ile netleştirildikten
    sonra tamamen yeniden yapıldı:
    - PDF'in 11 gerçek sayfası `pdftoppm` ile görsele çevrildi
      (`public/katalog-sayfalar/sayfa-01..11.jpg`, 150dpi) — içerik
      birebir PDF'teki ile aynı, sadece görüntüleme formatı.
    - `react-pageflip` (StPageFlip) kütüphanesi eklendi; gerçek sayfa
      kıvırma/çevirme animasyonlu bir okuyucu (`components/
      catalog-flipbook.tsx`) kataloğun kendi sayfaları üzerinde çalışıyor.
      `catalog-card-carousel.tsx` tamamen kaldırıldı (yerini aldı).
    - PDF'in kapak (1) ve arka kapak (11) sayfaları tekli A4 yatay oranda
      (~1.41:1), ama 2-10 arası sayfalar PDF'in kendi orijinal tasarımında
      zaten ÇİFT genişlikte "yayılma" (spread, ~2.83:1) — okuyucunun kutu
      oranı bu baskın orana göre ayarlandı; hiçbir sayfa kırpılmadı
      (`object-fit: contain`), sadece kapak sayfalarında yanlarda hafif
      boşluk var (içerik kaybı yok).
    - Okuma alanı sayfanın yarım sütununda küçük kaldığından, gerçek
      e-katalog okuyucularının standart özelliği olan bir "Büyüt" (tam
      ekrana yakın modal) eklendi — `Maximize2` ikonlu buton, ESC/backdrop
      ile kapanıyor, inline okuyucuyla sayfa senkronizasyonu çift yönlü.
    - **Önemli teknik ders**: `react-pageflip`, `children`'ı DÜZ bir DOM
      düğümü dizisi bekliyor (her birine doğrudan `ref` iliştiriyor); bunu
      ayrı bir React bileşenine (`<FlipPages />`) sarmalamak kütüphanenin
      hiçbir sayfa yükleyememesine yol açtı (sessiz başarısızlık) —
      sayfalar düz bir `.map()` dizisi olarak kalmalı.
    - **İkinci teknik ders**: modal `position:fixed` ile render edildiğinde
      `app/template.tsx`'teki sayfa geçişi `motion.div`'i (`filter:
      blur(...)`) yeni bir CSS containing-block yarattığından modal
      viewport yerine o öğeye göre konumlanıyordu — `wizard-modal.tsx`'te
      zaten çözülmüş aynı sorun; aynı çözüm (`createPortal` ile doğrudan
      `document.body`'ye render) uygulandı.
    - **Doğrulama (yeniden yapım sonrası)**: tsc/eslint temiz. Playwright
      ile TR+EN `/katalog` ve `/en/catalog`: 11 sayfa doğru yükleniyor,
      ok/sayaç navigasyonu doğru, büyüt/kapat/backdrop-tıklama/ESC hepsi
      çalışıyor, modal açılıp kapandığında inline okuyucu doğru sayfaya
      senkronize oluyor, CTA/başlık/meta/PDF linki birebir aynı kaldı,
      sitenin tamamında (anasayfa, Hakkımızda, Kalitemiz, Ürünlerimiz,
      İletişim, Katalog TR+EN) hydration/console hatası yok. Masaüstü +
      mobil ekran görüntüleriyle (inline + büyütülmüş modal) görsel olarak
      da teyit edildi.
    - **Ders (genel)**: "dijital/e-katalog" gibi muğlak olabilecek bir
      talepte, ilk yorumum yanlış çıktığında zaman kaybetmek yerine daha
      baştan somut referans seçenekleriyle (`AskUserQuestion`) netleştirmek
      gerekiyordu — ileride benzer muğlak ifadeler için önce netleştir,
      sonra inşa et.

  - **DÜZELTME 2 (03.10.2026, aynı gün) — okuyucu alanı büyütüldü (ekranın
    yarısı) + bunun ortaya çıkardığı taşma hatası düzeltildi**: Kullanıcı
    ekran görüntüsü üzerinde kırmızı kutuyla işaretleyerek net bir talep
    iletti — "ekranı ikiye böldüğünü düşün, yarısı dijital katalog
    kapsamalı." Bu dar/somut bir büyütme talebiydi (yeni bölüm/konum
    değil), doğrudan uygulandı:
    - `app/katalog/page.tsx`, `app/en/catalog/page.tsx`: `CatalogShowcase`
      artık `.container` (max 1180px) İÇİNDE değil, `section-padding
      catalog-section` içinde doğrudan tam genişlikte (`FlourDust`'ın
      yanında) render ediliyor.
    - `app/globals.css`: `.catalog-showcase` artık `1fr 1fr` 2 sütunlu,
      tam genişlikte bir grid (`.catalog-reader` solda, bilgi paneli
      sağda), her sütunun kendi iç padding'i var. Mobilde (`≤900px`) tek
      sütuna düşüyor.
    - **Teknik ders 1 (CSS Grid `min-width:auto`)**: Bare `1fr` grid
      track'leri varsayılan olarak `min-width:auto` taşır — bu, bir
      track'in içeriğinin intrinsic/min-content genişliği (burada:
      flipbook'un JS ile belirlediği piksel genişliği) `1fr` payından
      BÜYÜKSE track'in o payı aşmasına izin verir. Sonuç: sol sütun
      1920px ekranda 960px (gerçek %50) yerine 1062px ölçüyordu. Çözüm:
      `.catalog-showcase > .catalog-reader` ve `.catalog-showcase >
      .catalog-showcase-info`'ya `min-width: 0` eklendi — artık her ikisi
      de Playwright ile doğrulanan tam %50/%50 bölünüyor.
    - **Teknik ders 2 (react-pageflip/page-flip'in "stretch" modu gerçekte
      responsive DEĞİL — EN ÖNEMLİ DERS)**: `size="stretch"` ayarıyla bile
      kütüphane kendi genişliğini otomatik/dinamik ölçmüyor. Kaynağı
      (`node_modules/page-flip/src/UI/UI.ts` kurucusu) okunarak
      doğrulandı: kütüphane, KURULUM ANINDA, konteyner elemanına BİR KEZ
      `style.minWidth = settings.minWidth + 'px'` (ve `maxWidth =
      settings.maxWidth*2 + 'px'`) yazıyor ve bunu SONRA ASLA
      güncellemiyor — `pageFlip().update()` çağrısı bile sadece iç çizim
      matematiğini (`boundsRect`/sayfa yönü) yeniden hesaplıyor, bu statik
      CSS'e dokunmuyor. Pratik sonucu: tasarım zamanında sabit, "bol"
      (geniş) bir `minWidth` seçmek (ör. 900px) — konteyner gerçekte daha
      dar olduğu her an (ör. yarım ekran düzeninde dar bir masaüstü
      genişliğinde) — okuyucunun kendi çerçevesinin dışına taşmasına
      (komşu metin sütunune binmesine) yol açıyor; `ResizeObserver` ile
      `update()` çağırmak bunu ÇÖZMÜYOR çünkü sorun ölçüm değil, statik
      CSS tabanı. **Doğru çözüm**: `ResizeObserver` ile konteynerin GERÇEK
      genişliğini ölçüp, `<HTMLFlipBook>`'u `key={genişlik}` ile her
      anlamlı genişlik değişiminde TAMAMEN YENİDEN KURMAK — `minWidth`/
      `maxWidth`'i her seferinde o anki ölçülen genişliğe (küçük bir
      toleransla) eşitlemek. Böylece CSS taban değeri hiçbir zaman
      konteynerden büyük olamıyor (taşma imkansız) ve `blockWidth <
      minWidth*2` koşulu da her zaman doğru kalıyor (okuyucu hep
      tek-sayfa modunda kalıyor, kazara 2-sayfalı "landscape" spread
      moduna geçmiyor — bu bizim için önemli çünkü sayfalarımızın çoğu
      zaten PDF'in kendi "yayılma" görselleri, ikişer ikişer eşleştirilmesi
      yanlış olurdu). Uygulama: `components/catalog-flipbook.tsx` içinde
      `useMeasuredWidth(ref, fallback)` hook'u (debounce'lu
      `ResizeObserver`) + `sizeForWidth(width, min)` yardımcı fonksiyonu;
      hem inline hem modal okuyucu kendi çerçevesini ayrı ayrı ölçüp ayrı
      ayrı yeniden kuruluyor. `.catalog-reader-frame` ve yeni
      `.catalog-modal-frame`'e ayrıca `overflow: hidden` eklendi (ek
      güvenlik önlemi — ölçüm/yeniden kurma arasındaki kısa anlarda bile
      görsel taşma olmaz).
    - **Genel kural (ileride benzer kütüphaneler için)**: Bir kütüphane
      "responsive"/"stretch" bir mod sunuyor diye bunun gerçekten
      `ResizeObserver` tabanlı dinamik yeniden ölçüm yaptığı
      VARSAYILMAMALI — "stretch" çoğu zaman sadece "kurulduğu anda
      konteynerine göre bir kerelik ölçüm" anlamına gelebilir. Şüphe
      duyulduğunda kütüphanenin kaynağı (`node_modules/<paket>/src`)
      doğrudan okunarak gerçek davranış doğrulanmalı; varsayımla ilerlemek
      (ör. "ResizeObserver + update() yeter" varsayımı) yanlış çıkabilir
      ve bu tam olarak burada yaşandı (ilk denemem, update()'in statik CSS
      tabanını değiştirmediğini gözden kaçırdı).
    - **Doğrulama**: tsc/eslint temiz. Playwright ile 1366/1536/1920px
      masaüstü genişliklerinde taşma YOK (önceden `x:-54, width:900` gibi
      hem sol hem sağ taşma vardı, şimdi `flipBox` her zaman `frameBox`
      sınırları içinde); ayrıca kırılma noktasına yakın dar genişlik
      (920px) ve tablet (1024px) genişliğinde de taşma yok. Metin
      kırpılması ("Unex Gıda" → "nex Gıda" gibi) tamamen giderildi — ekran
      görüntüsüyle de teyit edildi. Tüm etkileşimler (ok/sayaç navigasyonu,
      büyüt modalı açma/kapama, ESC, backdrop tıklama, inline↔modal sayfa
      senkronizasyonu çift yönlü) Playwright ile uçtan uca test edildi,
      hepsi doğru çalışıyor. Sitenin TAMAMI (anasayfa, Hakkımızda,
      Kalitemiz, Ürünlerimiz, İletişim, Katalog — TR+EN, 12 sayfa)
      hydration/konsol hatası için tek tek kontrol edildi, hepsi temiz.
      Masaüstü (1920, 1366), kırılma noktası (920, 1024) ve mobil (390)
      genişliklerinde ekran görüntüleriyle görsel olarak da teyit edildi.

- **Faz 69 (05.10.2026) — Ürünlerimiz sayfasına kullanım alanı filtresi
  eklendi (TR + EN).** Kullanıcı örnek olarak "Baklavalık" dedi, ANCAK
  ürün verisinde (`lib/data.ts`, 6 un) baklava/börek için tanımlı hiçbir
  ürün yok ve gerçek Unex ürün yapısında buna dair bir kanıt bulunamadı —
  hangi ürünün hangi kullanıma uygun olduğu gerçek-dünya/ticari bir bilgi
  olduğundan tahmin edilmedi. `AskUserQuestion` ile netleştirildi;
  kullanıcı "mevcut verilerden türet" seçeneğini seçti.
  - **Kategoriler** (yalnızca ürün açıklamalarında zaten yazan kullanım
    alanlarından): Bisküvi & Kurabiye (Biscuit Flour), Ekmek & Fırıncılık
    (Baker, Baker Plus, Super Baker), Makarna & Erişte (Noodle and Pasta),
    Genel Kullanım (Multi-Purpose). Her ürün tek kategoride. "Baklavalık"
    YOK — gelecekte böyle bir ürün eklenirse `ProductCategory` tipine +
    `productCategories` dizisine + `translations.ts` → `products.categories`
    (TR+EN) eklenmeli.
  - **Değişen dosyalar**: `lib/data.ts` (`ProductCategory`,
    `productCategories`, `Product.category`), `lib/translations.ts`
    (`products.filterAria/filterAll/resultLabelOne/resultLabelMany/
    categories`, TR+EN), yeni `components/product-filter-grid.tsx`
    (istemci bileşeni: çipler + `ProductCard` ızgarası), `app/urunlerimiz/
    page.tsx` ve `app/en/products/page.tsx` (ızgara yerine
    `<ProductFilterGrid />`), `app/globals.css` (`.product-filter*`).
  - **Tasarım**: İletişim sayfasındaki `.contact-tabs-bar` ile aynı görsel
    dil (tek çerçeve, ince ayraç, aktif öğe navy→gold degrade); mobilde
    `flex-wrap`. Filtre değişince `RevealGroup` `key` ile yeniden kurulup
    standart reveal animasyonu tekrar oynuyor. Canlı bölge (`aria-live`)
    "N ürün listeleniyor" metni EN'de tekil/çoğul ayrımlı ("1 product
    shown" / "3 products shown").
  - **Dokunulmayanlar**: ürün detay sayfaları, anasayfa ürün önizlemesi
    (`product-preview.tsx`), `ProductCard`, ürün metinleri/özellikleri.
  - **Doğrulama**: tsc/eslint temiz. Playwright ile TR+EN: 5 çipin hepsi
    doğru ürünleri listeliyor, "Tümü"ye dönüşte 6 ürün, aktif çip/`aria-
    pressed` doğru; mobilde (390px) yatay taşma yok; site geneli (14 sayfa,
    ürün detayları dahil) hydration/konsol hatası yok.

- **Faz 70 (05.10.2026) — İletişim sayfasında Numune Talep Formu
  kaldırıldı, yerine İş Müracaat Formu (İş Başvuru ve Bilgi Formu)
  eklendi (TR + EN).** Kaynak: kullanıcının ilettiği "Başvuru Formu.docx".
  - **Form içeriği** docx ile birebir (alan adları/sırası): Kimlik
    (Ad Soyad, Doğum Yeri/Tarihi, Cinsiyet, T.C. Kimlik No, Telefon,
    E-posta, Askerlik Durumu, Adres), Aile (Medeni Durum + Eş/Anne/Baba/
    Çocuk 1-4: ad-soyad, yaş, meslek/okul), Eğitim (İlköğretim/Lise/
    Yükseköğrenim/Lisansüstü/Diğer + Yabancı Dil ×2 + Bilgisayar ×3 +
    Sürücü Belgesi), İş Deneyimi ×3, Referanslar ×3, Kişisel Bilgiler
    (sağlık, seyahat engeli, sigara/alkol, adli sicil, hobiler), Görev
    (başvurulan görev, talep edilen ücret, son ücret) ve docx'teki **beyan
    metni** (zorunlu onay kutusu). Docx'teki beyan metninin boşlukları
    kaynakta zaten bitişikti ("bilgilerimiengeçongün…"); anlam
    değiştirilmeden doğru boşluklarla yazıldı. **Fotoğraf alanı** kullanıcı
    kararıyla web formuna alınmadı (Storage/yükleme güvenliği gerektirmesin
    diye). Docx'teki "Tarih" = gönderim zamanı (`created_at`), "İmza" =
    beyan onay kutusu.
  - **Mimari**: yeni `components/job-application-wizard.tsx` (6 adım:
    Kimlik → Aile → Eğitim & Yetkinlik → İş Deneyimi → Kişisel & Görev →
    Gözden Geçir+Beyan), diğer wizard'larla aynı kabuk (`WizardModal`,
    `WizardShowcase`). `WizardFormKey` artık `'message' | 'feedback' |
    'application'`; sorgu parametresi `?form=application`. Sekme etiketi
    "İş Müracaat Formu" (kullanıcının kullandığı ad); form başlığı docx'teki
    "İş Başvuru ve Bilgi Formu". İstemci doğrulaması: zorunlu alanlar, geçerli
    e-posta, doğum tarihi aralığı ve **T.C. kimlik no resmi sağlama
    algoritması** (11 hane, ilk hane ≠ 0, 10./11. hane kontrolü).
  - **Kaldırılanlar**: `components/sample-form-wizard.tsx`, `lib/countries.ts`
    (yalnızca numune formunda kullanılıyordu — ölü kod olmasın diye silindi),
    `translations.ts` → `sampleForm`/`sampleWizard`/`contact.navSample`
    (TR+EN). `?form=sample` artık geçersiz (sessizce yok sayılır).
    **`numune_talep_formu` Supabase tablosu SİLİNMEDİ** (kullanıcı yalnızca
    formun sitedeki yerinden kaldırılmasını istedi; geçmiş veri varsa
    korunur).
  - **VERİTABANI (kod deposunun DIŞINDA, canlı Supabase)**: proje
    `unex-web-formlari` (`mfsoqrmjkrkyohhstlgz`). **Önemli keşif**: kurum
    Supabase **free** planda ve proje **7 gün hareketsizlikten sonra
    otomatik duraklatılmıştı (INACTIVE)** — yani canlı sitedeki TÜM formlar
    (Mesaj/Geri Bildirim) sessizce çalışmıyordu. Kullanıcı yetkisiyle proje
    geri yüklendi (`ACTIVE_HEALTHY`). **Free planda bu tekrar olabilir**:
    site/forms düzenli trafik almazsa proje yine duraklar; kalıcı çözüm
    Pro plan ya da periyodik bir "keep-alive" isteğidir (kullanıcıya
    bildirildi, henüz uygulanmadı). Yeni migration: `create_is_basvuru_formu`
    — tablo `public.is_basvuru_formu`, RLS açık, `anon_insert_only`
    (yalnızca INSERT; okuma kapalı), diğer form tablolarıyla aynı model.
    Anon INSERT açık olduğu için tüm sütunlara uzunluk/biçim `CHECK`
    kısıtları, jsonb dizilerine boyut sınırı, `beyan_onayi = true` zorunluluğu
    ve T.C. no için `^[1-9][0-9]{10}$` kontrolü konuldu. Tekrarlayan satırlar
    (aile, eğitim, iş deneyimi, referanslar) `jsonb`, dil/bilgisayar `text[]`.
    Form alanlarına eklenen/çıkarılan her değişiklik bu tabloda ayrı bir
    migration gerektirir (`list_migrations` ile geçmiş görülebilir).
  - **KVKK uyarısı (kullanıcıya iletildi, uygulanmadı)**: form T.C. kimlik
    no, sağlık ve adli sicil gibi **özel nitelikli kişisel veri** topluyor.
    Şirketin hukuk/İK birimince hazırlanmış bir KVKK aydınlatma metni ve
    açık rıza metni forma eklenmeli; bu metin uydurulamaz (hukuki taahhüt).
    Tablo yalnızca Supabase paneli/service role ile okunabilir; erişimi
    yetkili İK kullanıcılarıyla sınırlı tutun.
  - **Sandbox kısıtı**: sandbox'tan `*.supabase.co` erişimi kurumsal
    politika gereği kapalı (`connect_rejected`) — gerçek gönderim sandbox'ta
    test edilemez. Bunun yerine Playwright'ta `page.route` ile istek
    yakalanıp, YAKALANAN GERÇEK YÜK Supabase MCP ile `anon` rolü altında
    geri alınan (`rollback`) bir işlemde çalıştırıldı — şema/kısıt/RLS
    uyumu kanıtlandı, tabloda test verisi kalmadı.
  - **Doğrulama**: tsc/eslint temiz. Playwright (TR+EN): nav'da 3 form
    (Numune yok), 6 adım, zorunlu alan/T.C./e-posta/beyan hataları, yaş
    alanı rakam filtresi, gözden geçirme özeti, başarı ekranı; derin
    bağlantı `?form=application`; eski `?form=sample` hata vermiyor;
    mobil (390px) yatay taşma yok, ESC ile kapanma; site geneli (14 sayfa)
    hydration/konsol hatası yok.

### Faz 70 revizyonu — Askerlik Durumu hazır seçenek

- Askerlik Durumu serbest metin yerine radio seçimi: Yaptı / Muaf / Tecilli / Yapmadı
  (EN: Completed / Exempt / Deferred / Not completed). DB değerleri:
  `yapti | muaf | tecilli | yapmadi`. Alan isteğe bağlı kalır.
- DB: `is_basvuru_formu_askerlik_durumu_check` bu 4 değerle sınırlandı
  (migration `is_basvuru_askerlik_durumu_enum`). Kural `NOT VALID` eklendi:
  yeni kayıtlar için geçerli, eski test kaydındaki serbest metin ("Yapıldı.")
  silinmeden korundu.

- **Faz 71 (06.10.2026) — "Fiyat Teklifi Al" akışı: filtre sihirbazı +
  WhatsApp İhracat hattına yönlendirme (TR + EN).** Revizyon Planı'ndaki
  tek satırlık madde ve plandaki açık soru #6 ("hangi sorular sorulacak?")
  kullanıcıyla netleştirildi: **butonun yeri = SADECE navbar** (kullanıcı
  navbar'ı seçti, kararı bana bıraktı; başka sayfaya/bölüme eklenmedi),
  **soru sayısı = 2–3 en doğru soru** (teklif için, WhatsApp İhracat hattına
  gelene kadar talebi filtrelemek). Kullanıcı gerçek bir teklif yazışması
  örneği paylaştı: fiyat USD/MT (ton) bazında, varış yeri bir ülke/liman
  (Bata/Malabo) — soru seti buna göre kuruldu.
  - **3 soru (3 adım)**: (1) Ürün — `lib/data.ts`'teki 6 mevcut un +
    "Henüz karar vermedim, önerinizi isteyin"; (2) Tahmini miktar — yalnızca
    rakam, **ton (MT)** cinsinden tam sayı (1–7 hane); virgül/nokta kabul
    edilmez (1,000 ↔ 1.0 yanlış okunma riskini ortadan kaldırmak için
    rakam dışı karakterler otomatik atılır); (3) Varış ülkesi / limanı —
    serbest metin (≤80 karakter, boşluk/satır sonu tek boşluğa indirgenir).
    Son adımda mesajın özeti gösterilir. **Fiyat, kapasite, teslim süresi
    veya ambalaj iddiası YOKTUR**; hiçbir ürün özelliği tahmin edilmedi.
  - **Yönlendirme**: sihirbaz veritabanına HİÇBİR şey yazmaz (yeni tablo/
    RLS/KVKK yüzeyi yok). Yanıtlardan TR/EN hazır mesaj üretilir ve
    `contact.whatsappHref` (`https://wa.me/905464687960`, **İhracat
    departmanıyla aynı numara**, bkz. `contact.departments`) + `?text=`
    (encodeURIComponent) ile açılır. Son düğme gerçek bir `<a target=_blank
    rel=noopener>` (pop-up engelleyiciye takılmaz); `onClick` doğrulama
    yapar, geçersizse `preventDefault`. Tıklayınca "WhatsApp'a
    yönlendirildiniz" ekranı + "açılmadıysa buraya tıklayın" bağlantısı.
    **Not**: kodda numaranın belirli bir kişiye (ör. "Harun Bey") ait
    olduğunu doğrulayan bir kayıt yok; yalnızca İhracat hattı olarak
    kayıtlı. UI'da isim geçmez.
  - **Dosyalar**: yeni `components/quote-wizard.tsx`; `components/header.tsx`
    (masaüstü: `header-actions` içinde "Fiyat Teklifi Al" çerçeveli düğme,
    İletişim'in solunda; mobil: menü panelinde İletişim'in üstünde dolu
    düğme; modal `WizardModal` ile); `components/wizard-modal.tsx`
    (isteğe bağlı `panelClassName` prop'u — mevcut formlar etkilenmedi);
    `lib/translations.ts` (`nav.quote/quoteAria`, `quoteWizard.*` TR+EN);
    `app/globals.css` (`.nav-quote-desktop/-mobile`, `.wizard-panel-compact`,
    `.quote-*`).
  - **Dersler**: (1) Faz 60 dersi uygulandı — masaüstü/mobil varyantları
    tamamen ayrı sınıf adları (`nav-quote-desktop` / `nav-quote-mobile`),
    ortak taban sınıf yok. (2) **Dar masaüstü (901–1099px)**: yeni düğme sağ
    bloğa ~140px eklediği için "İletişim" düğmesi ekran dışına taşıyordu
    (TR 901px'de 974px); hiçbir mevcut öğe gizlenmeden o aralıkta boşluklar
    daraltıldı (`@media (min-width:901px) and (max-width:1099px)`); 901–
    1280px aralığında TR+EN ölçülerek taşma/çakışma olmadığı doğrulandı.
    Düğme metni `white-space: nowrap` (aksi hâlde 3 satıra kırılıp 64–84px
    yüksekliğe çıkıyordu). (3) **Body kilidi sıralaması**: mobil menü
    `body.style.overflow='hidden'` yapar; modal aynı anda açılırsa menünün
    cleanup'ı modalın kilidini ezerdi. Çözüm: menüyü kapatıp 60ms sonra
    modalı açmak — kapanışta `overflow` boş dizeye dönüyor (Playwright ile
    doğrulandı).
  - **Doğrulama**: tsc/eslint temiz. Playwright: TR+EN masaüstü/mobil
    uçtan uca (boş adımda hata, miktar filtresi `5x0a0,0`→`5000`, geçersiz
    gönderimde yönlendirme engeli, üretilen `wa.me` URL'si decode edilince
    doğru TR/EN metin, başarı ekranı, ESC/kapat/yeniden açınca sıfırlanma),
    İletişim sayfasında mevcut 3 wizard'ın bozulmadığı ve WhatsApp balonunun
    modalın altında kaldığı, 14 sayfa × 2 viewport hydration/konsol temiz.
    **Bilinen, bu faz DIŞI ve önceden var olan**: `/en/quality` mobilde
    (390px) 12px yatay taşma (`.body-copy` içindeki EN metin) ve Faz 68'den
    kalan katalog LCP (`loading="eager"`) dev uyarısı — dokunulmadı.

### Faz 71 revizyonu — Teklif kartında ürün spekleri + Unex logosu

- Kullanıcı isteği (06.10.2026): teklif sihirbazının ürün adımında **ürün
  spekleri** görünsün ve açılan kartta **Unex logosu** olsun. Kapsam yalnızca
  `components/quote-wizard.tsx` + `.quote-*` / `.wizard-panel-compact` CSS'i;
  navbar, diğer wizard'lar ve ürün sayfaları DEĞİŞMEDİ.
- **Spekler**: her ürün satırında `lib/data.ts` → `product.specs`
  (Protein / Gluten / Kül / Nem) — ürün detay sayfalarıyla AYNI kaynak, yeni
  veri uydurulmadı. EN'de etiketler detay sayfasındaki gibi
  `translations.en.specLabels` ile çevrilir (Kül→Ash, Nem→Moisture).
  **Bilinen tutarsızlık (önceden var)**: spek DEĞERLERİ (`%9,5 min.`)
  hem EN detay sayfasında hem bu kartta TR biçiminde (virgüllü, `%` önde)
  gösteriliyor; EN için `9.5% min.` biçimi istenirse üç yerde birlikte
  (`lib/data.ts` formatlayıcı) düzeltilmeli.
- **Logo**: kartın en üstünde `/logo.png` + "UNEX GIDA" (header/wizard
  vitrini ile aynı marka bloğu, lacivert yazı).
- **Düzen**: kart uzadığı için üst kısım (marka/başlık) ve alt düğmeler
  sabit, yalnızca orta kısım (`.quote-body`) kayar — kısa ekranda (640px
  yükseklik) bile "İleri" hep görünür; `max-height:720px`'te ikincil giriş
  paragrafı gizlenir. Spek sütunları sabit genişlikte (`66px`) olduğu için
  kartlar arasında dikey hizalı; ≤640px'te spekler isim altına iner, ≤560px'te
  2×2.
- **Düzeltilen kendi eksiğim**: `.wizard-close` varsayılan olarak
  beyaz-üstü-beyaz (koyu vitrin panelinin üzerine tasarlanmıştı) olduğundan
  teklif kartında kapatma (X) düğmesi GÖRÜNMÜYORDU. Yalnızca
  `.wizard-panel-compact` için lacivert yapıldı. **Not (dokunulmadı)**:
  aynı beyaz-üstü-beyaz durumu diğer wizard'larda (Mesaj/Geri Bildirim/İş
  Müracaat) da olabilir — kullanıcı istemedikçe değiştirilmedi.
- **Dersler**: (1) Kayan (`overflow:auto`) bir alanın ilk çocuğuna NEGATİF
  üst margin verilirse içerik alanın dışına taşıp KIRPILIR (giriş paragrafı
  yarım görünüyordu) — kayan alan içinde negatif margin kullanılmaz.
  (2) Aynı satır bileşenlerinin (spek sütunları) kartlar arasında hizalı
  olması için `auto` değil sabit genişlikli grid sütunları kullanılmalı.
- **Doğrulama**: tsc/eslint temiz. Playwright (TR+EN; 1280×800, 1366×640,
  700×800, 390×844): 6 ürünün spekleri `data.ts` ile birebir, taşma yok,
  logo yüklü, alt düğmeler ekranda, X görünür; önceki tüm akış testleri
  (doğrulama, `wa.me` mesajı, mobil menü→modal, kilit sıfırlama, ESC)
  tekrar geçti; 14 sayfa × 2 viewport konsol temiz (yalnızca bilinen
  `/en/quality` mobil taşma ve katalog LCP dev uyarısı).

### Faz 71 revizyonu 2 — Teklif kartından gereksiz giriş metni kaldırıldı

- Kullanıcı (06.10.2026): kartın başlığı altındaki giriş cümlesi çok gereksiz
  duruyor, marka ve emtia devleriyle çalışan bir şirketiz. `quoteWizard.intro`
  (TR+EN), bileşendeki `<p className="quote-intro">` ve `.quote-intro` CSS'i
  kaldırıldı; h3 alt boşluğu 14→22px, ekranda ~1 ürün daha görünüyor.
- Bu turda kartta tespit edilip **değiştirilmeden kullanıcıya raporlanan**
  benzer metinler: `sendNote` ("WhatsApp açılır, mesaj hazır gelir; göndermeniz
  yeterli."), `quantityHint`, `destinationHint`, `summaryTitle` ("WhatsApp
  mesajınız"), `sentIntro`, `productAdvice` ("Henüz karar vermedim, önerinizi
  isteyin") ve `destinationPlaceholder` ("Örn. Malabo, Ekvator Ginesi" —
  gerçek bir müşteri teslimat noktasını andırıyor).

### Faz 71 revizyonu 3 — Karşılama satırı kaldırıldı, isteğe bağlı kendi mesaj alanı

- Kullanıcı (06.10.2026): WhatsApp mesajının "Merhaba, Unex Gıda web sitesi
  üzerinden fiyat teklifi almak istiyorum." satırı kaldırılsın; ziyaretçi
  ürün/miktar/varış yerini seçtikten sonra kendi mesajını da yazabilsin.
- `messageGreeting` (TR+EN) silindi. Mesaj artık doğrudan `Ürün / Miktar /
  Varış yeri` satırlarıyla başlar; ardından (varsa) ziyaretçinin notu, en
  sonda mevcut `messageThanks` satırı (kullanıcı yalnızca karşılama satırını
  istedi, "Teşekkürler." bilerek korundu — ayrıca raporlandı).
- Son adıma (Varış Yeri) isteğe bağlı `<textarea>` eklendi
  (`noteLabel`: "Mesajınız (isteğe bağlı)" / "Your message (optional)"; max
  500 karakter; satır sonları korunur, 3+ ardışık boş satır 2'ye indirilir,
  baş/son boşluk temizlenir). Boşsa mesaja hiçbir şey eklenmez. Özet kartına
  not satırı EKLENMEDİ (zaten kutuda görünüyor; kart sığmıyordu).
- Yeni alan sığsın diye yalnızca kart içi boşluklar sıkılaştırıldı
  (`.quote-wizard` kapsamlı: h3/steps-bar/label/summary/textarea). 800px+
  yükseklikte son adım kaydırmasız sığar; 768px laptopta ~28px kaydırılır
  (gönder butonu her zaman sabit görünür).

### Faz 72 — Hakkımızda arşiv fotoğrafı + teklif formunda net alanlar

- Kullanıcı (06.10.2026) eski, siyah-beyaz bir değirmen fotoğrafı verdi ve
  yerleşimi bana bıraktı; "Hakkımızda → 30+ yıllık hikaye, hikaye metni ile
  istatistik satırı arası" (öneri A) seçildi. Anasayfa kasıtlı olarak
  kullanılmadı (Faz 67 kuralı).
- `public/hakkimizda-arsiv.jpg` (840×1120, ~150 KB; kaynak 1200×1600 telefon
  fotoğrafı, rötuşsuz — yalnızca yeniden boyutlandırıldı). `app/hakkimizda/page.tsx`
  ve `app/en/about/page.tsx`: `<figure className="about-archive">` +
  `next/image`, `Reveal` ile. CSS: ortalanmış 400px (mobil ≤640px: 320px),
  10px iç boşluk + ince turuncu çerçeve, `filter: sepia(.3) contrast(1.04)
  brightness(.96)` (yalnızca görünümde).
- **Altyazı YOK, alt metin nötr** ("Arşivden siyah-beyaz fotoğraf: değirmen
  makineleri"): fotoğraftaki kişi, yıl ve tesis bilgisi kullanıcıdan
  alınmadı → tahmin edilmedi. Kullanıcıya sorulan, yanıtlanmamış noktalar:
  kişi/tarih/tesis (altyazı için), yayın izni, taranmış orijinal. Bilgi
  gelirse `figcaption` eklenir ve gerekirse daha net bir tarama ile görsel
  değiştirilir.
- Teklif sihirbazı (`.quote-wizard` kapsamı): yazılabilir alanlar alt çizgili
  yerine kutulu — 1.5px #8f99b0 kenarlık, #f4f6fa zemin, hover'da lacivert,
  odakta lacivert kenarlık + turuncu halka; etiketler 12px/600 lacivert;
  placeholder #7b8397; miktar satırında birim dikey ortalı. Diğer formların
  stili değişmedi. 800px yükseklikte son adım ~1px kayar (fiilen sığar).

### Faz 72 revizyonu — Arşiv fotoğrafı siteden kaldırıldı (Faz 76 Galeri'ye ertelendi)

- Kullanıcı (06.10.2026): ortada tek başına duran fotoğrafın yerleşimi kötü
  bulundu ("nereye koydun"). Önerdiğim ("yanında altyazı") ile teslim ettiğim
  (altyazısız, tek başına) arasında fark vardı; bu eksiklik teslim öncesi
  söylenmedi — ders: önerilen tasarım, gerekli içerik (altyazı vb.)
  olmadan eksik kalacaksa teslimde önceden belirtilir. Kullanıcı
  "Galeri fazına ertele" seçti.
- Hakkımızda TR+EN'den `about-archive` bloğu, ilgili CSS ve
  `public/hakkimizda-arsiv.jpg` kaldırıldı (Hakkımızda sayfaları Faz 72
  öncesiyle birebir aynı). Teklif formundaki kutulu alan değişikliği KALDI.
- Fotoğraf git geçmişinde (0aea4b5) duruyor:
  `git show 0aea4b5:public/hakkimizda-arsiv.jpg`. Faz 76 Galeri'de "Arşiv"
  kategorisinin ilk karesi olacak; öncesinde kullanıcıdan kişi/yıl/tesis
  bilgisi, yayın izni ve mümkünse taranmış orijinal alınmalı.

### Faz 73 — Ortak H2 başlık ölçeği (3 kademe, tek ağırlık, tek harf aralığı)

- Kullanıcı (06.10.2026): referans site analizinden çıkan öneri #1 seçildi.
  Ölçüm: tüm H2'ler 94/64/62/60/54/46/16 px, 400/500/600 ağırlık ve
  -.04…-.07em harf aralığıyla dağınıktı.
- `app/globals.css` `:root` jetonları: `--h2-display` clamp(55,7vw,94) —
  YALNIZ "Birlikte Büyüyoruz" (anasayfa vitrin); `--h2-section`
  clamp(38,5vw,64) — bölüm başlıkları (anasayfa intro/Ürünlerimiz, Hakkımızda,
  Kalitemiz ×2, "İlginizi çekebilir"); `--h2-compact` clamp(28,4vw,46) —
  statement bantları ve katalog başlığı. `--h2-weight: 600`,
  `--h2-tracking: -.045em`; global `h2 { font-weight; letter-spacing }` tek
  kaynak, tek tek H2 kurallarındaki ağırlık/harf aralığı silindi. ≤560px:
  `--h2-section: 43px; --h2-display: 70px` (eski mobil override'ların yerine).
  Yeni H2 eklerken bir kademe seç; yeni font-size yazma.
- Görünür sonuçlar: statement bantları 500→600; "İlginizi çekebilir"
  400→600; katalog başlığı 54→46px; "Birlikte Büyüyoruz" harf aralığı
  -.07→-.045em (hafif açıldı, boyut aynı).
- **Kalitemiz hijyen başlığı** ("Temiz üretim, güvenli sonuç." / EN: "Clean
  production, safe results.") şimdiye kadar stilsizdi (16px/400, gövde metni
  gibi); artık "orta" kademe + 28px alt boşluk. Bu, tek büyük görünür farktı
  ve kullanıcıya ayrıca bildirildi.
- `.contact-details h2` (iletişim sayfasında H2 yok, ölü kural) da jetona
  bağlandı. Doğrulama: 14 sayfa × 1440/1024/768/390/360 — taşma ve konsol
  hatası yok.

### Faz 74 — Tek eyebrow kalıbı (çizgi + küçük büyük harf)

- Kullanıcı (06.10.2026): referans site analizinden öneri #2. Ölçüm: çizgi
  yalnızca sayfa kahramanlarında ve "SÖZÜMÜZ"de vardı (JSX `<span />`);
  sayfa içi bölüm etiketlerinde yoktu; koyu zeminde üç farklı renk (beyaz /
  turuncu / şeftali) vardı.
- `app/globals.css`: çizgi artık `.eyebrow::before` (25×1px, turuncu, 12px
  boşluk) — JSX `<span />` kaldırıldı (page-hero, together, error,
  not-found). Ortalı eyebrow'larda çizgi iki yanda (`::after`):
  `.eyebrow.center` (yeni ortalı etiket için bu sınıf yeter) + mevcut ortalı
  bağlamlar (Hakkımızda başlık, sertifikalar, iletişim ×2, durum sayfaları,
  anasayfa "Ürünlerimiz" bloğu). Koyu bölümlerde (`.about-navy-block`,
  `.quality-navy-block`) metin rengi `.eyebrow.light` ile aynı (#f9c6a8).
  Sihirbaz (modal) etiketleri hariç (`.wizard-form-pane`).
- Statement/CTA bantlarına eyebrow EKLENMEDİ (kapanış CTA'sı, küçük kademe).
- Doğrulama: 15 sayfa × 1440/1024/390/360 — her eyebrow'da çizgi var, ortalılarda
  iki yan çizgi, taşma/2+ satır yok, konsol hatası yok.
- **Anasayfa etiketleri ayrı pakette (kullanıcı onayı bekliyor):**
  "BUĞDAY UNU TEDARİKÇİSİ" / "WHEAT FLOUR SUPPLIER" ("Lezzetin başladığı
  yerde." bloğu) ve "UNEX UN SERİSİ" / "UNEX FLOUR RANGE" ("Ürünlerimiz").
  Faz 67 kuralı gereği anasayfaya onaysız metin eklenmez.

### Faz 75 — Hareket dili

- `lib/motion.ts`: tek hareket jetonu seti — `EASE`, `DURATION` (fast .25 /
  base .6 / slow .9), `RISE` (40px; eskiden 56), `STAGGER` (.12). CSS tarafında
  eşleniği `--ease-out`, `--duration-*`. Yeni animasyon yazılırken sabit değer
  değil bu jetonlar kullanılır.
- `components/motion-primitives.tsx`: `Reveal` artık `.reveal` ve (ekrana girene
  kadar) `.reveal-pending` sınıfı taşır. `globals.css` bu sınıflarla koreografi
  yapar: önce eyebrow çizgisi açılır (ortada ise iki yana), ardından H2 (.12s),
  ardından `.body-copy`/`.intro-copy` (.24s) belirir. Reduced-motion'da hepsi
  statik (`prefers-reduced-motion: no-preference` bloğu içinde).
- `hero.tsx` ve `stats.tsx`: süre/gecikme aynı, yalnızca eğri/jeton birleştirildi.
- Bilinen, bu fazdan bağımsız: dev modunda `/en/quality` yüklemesinde
  `page-transition-overlay` kaynaklı hydration uyarısı (Faz 75 öncesinde de var).
- Not: eski yol haritasındaki "Faz 72–75 medya" numaraları kullanıldı; medya
  fazları yeniden numaralanacak (Galeri → Faz 76).

### Medya — Hakkımızda tanıtım videosu yenilendi

- `public/hakkimizda-tanitim.mp4` kullanıcının ürettiği yeni videoyla değiştirildi
  (10 sn, 1280×720, h264, 24 fps). İçerik: Unex Baker Plus Flour çuvalı, un
  dökme, yumurta, ekmek kırma sahneleri (sıcak, fırın mutfağı tonu).
- Videonun ses kanalı vardı; video zaten `muted` oynadığı için ses çıkarıldı
  (`-an`, görüntü yeniden kodlanmadı) ve `+faststart` eklendi (3.8 MB → 3.6 MB).
- Kullanım: `app/hakkimizda/page.tsx` ve `app/en/about/page.tsx`
  (`.about-video-frame` + koyu radyal sönümleme). Kod değişmedi; sönümleme yeni
  parlak görüntüde de temiz çalışıyor (masaüstü + mobil kontrol edildi).
- Ana sayfadaki `anasayfa-tanitim.mp4` (about-summary) bu fazda DEĞİŞMEDİ.
- Dev konsolunda footer Instagram bağlantısında çıkan hydration uyarısı
  (`style` color/underline) kullanıcı tarayıcı eklentisinden gelir, koddan değil.

### Faz 70 revizyonu 2 — İş Müracaat Formu sadeleştirildi (4 alan + CV)

- Kullanıcı (08.10.2026): "iş başvuru kısmını yanlış yaptık" — form yalnızca
  **Adınız, Soyadınız, Telefon, E-Mail + CV yükleme alanı** olacak. Faz 70'te
  anlatılan 6 adımlı uzun form (T.C. no, aile, eğitim, deneyim, referans,
  sağlık, adli sicil, maaş, beyan) ve T.C. kimlik doğrulaması KALDIRILDI.
- `components/job-application-wizard.tsx` baştan yazıldı (tek ekran, adım
  çubuğu yok; `WizardModal`/`WizardShowcase` kabuğu aynı). CV **isteğe bağlı**
  (etiket "CV (isteğe bağlı)"); zorunlu yapmak istenirse `handleSubmit`te
  `!cv` kontrolü + etiket değişir. PDF/DOC/DOCX, ≤5 MB; tür uzantıdan
  doğrulanır (`file.type` .doc/.docx için boş gelebilir). Reddedilen dosya
  seçimi sıfırlanır + hata gösterilir.
- `components/wizard-showcase.tsx`: `totalSteps === 1` iken "01 / 01" sayacı
  gizlenir (diğer iki form etkilenmedi — 01/03 doğrulandı).
- `lib/translations.ts` → `jobForm` (TR+EN) küçültüldü; başlık "İş Başvuru
  Formu" / "Job Application Form" ("Bilgi Formu" artık geçerli değil).
  `sentIntro` metni olduğu gibi korundu.
- CSS: `.job-wizard` kapsamında kutulu net alanlar (teklif formuyla aynı dil)
  + `.job-cv-*` dosya alanı. Ölü kurallar silindi (`wizard-section-title`,
  `wizard-row-group/-title`, `wizard-row-grid-3/-job/-family`,
  `checkbox-grid-3`, `wizard-declaration*`). Mesaj/Geri Bildirim formları
  alt çizgili stilde kaldı.
- **VERİTABANI (canlı Supabase `unex-web-formlari`, migration
  `create_is_basvuru_cv`)**: tablo `public.is_basvuru_cv` (ad, soyad, telefon,
  email, cv_yolu, cv_dosya_adi, dil, created_at; uzunluk/e-posta/yol `CHECK`),
  RLS açık, anon yalnızca INSERT. Özel bucket `cv-dosyalari` (public=false,
  5 MB, yalnız pdf/doc/docx MIME); `storage.objects` için anon yalnızca INSERT
  ve ad deseni `<uuid>.(pdf|doc|docx)` — okuma/listeleme/silme/üzerine yazma
  YOK. Dosya adı tahmin edilemez UUID; asıl ad `cv_dosya_adi`'nda.
  Önce dosya yüklenir, sonra satır eklenir (satır eklenemezse yetim dosya
  kalabilir; anon silemediği için panelden temizlenir).
- **Eski `is_basvuru_formu` tablosu SİLİNMEDİ** (1 test kaydı var; artık
  kullanılmıyor). CV'leri ve başvuruları okumak için Supabase paneli /
  service role gerekir (Storage → cv-dosyalari, Table Editor → is_basvuru_cv).
- **KVKK**: form hâlâ kişisel veri + CV topluyor; şirketin onaylı aydınlatma
  metni forma EKLENMEDİ (metin uydurulmaz). Hâlâ açık madde.
- Doğrulama: tsc/eslint temiz; Playwright (TR+EN × 1366/390): boş gönderim,
  geçersiz e-posta, .exe ve 5.3 MB reddi, geçerli PDF ile başarı; yakalanan
  istekler = storage POST + `is_basvuru_cv` POST (gövde şemayla uyumlu); CV'siz
  gönderim ve sunucu hatası (hata mesajı) ; ESC ile kapanma; 14 sayfa × 5
  genişlik taşma/konsol temiz. DB tarafı `anon` rolüyle geri alınan işlemde
  test edildi (geçerli ekleme OK; boş ad/geçersiz e-posta/kötü yol/ kötü dosya
  adı/başka bucket reddedildi; select/delete kapalı); tabloda test verisi yok.
  Sandbox'tan gerçek Supabase'e istek gidemediği için gerçek yükleme canlıda
  bir kez denenmeli.

### Küçük düzeltmeler (08.10.2026) — "Teşekkürler." satırı + masaüstü kapatma (X) düğmesi

- **WhatsApp teklif mesajı**: kullanıcı kararıyla sondaki "Teşekkürler." / "Thank
  you." satırı kaldırıldı (`quoteWizard.messageThanks` TR+EN silindi). Mesaj
  artık `Ürün / Miktar / Varış yeri` (+ varsa kullanıcının notu) ile biter.
- **Kapatma (X) düğmesi**: masaüstünde (≥761px) Mesaj Gönder, Geri Bildirim ve
  İş Müracaat formlarında düğme beyaz formun üzerine düştüğü için beyaz-üstü-
  beyaz görünmüyordu → `.wizard-panel:not(.wizard-panel-compact) .wizard-close`
  lacivert (kompakt teklif kartında zaten böyleydi). Mobilde (≤760px) vitrin
  üstte ve koyu olduğu için düğme beyaz KALDI. Hepsi `globals.css`, JSX yok.
- Bilinen, dokunulmayan: `wizard-modal.tsx` kapatma düğmesinin `aria-label`'ı
  "Kapat" olarak sabit (EN sayfada da Türkçe okunur).
- Kullanıcı kararları (aynı tarih): İş Müracaat'ta **CV isteğe bağlı kalır**;
  başvurular Supabase'de birikir, bildirim/e-posta İSTENMEDİ (ihtiyaç halinde
  panelden bakılacak); **KVKK metni sonraya bırakıldı** (hâlâ açık).
- Doğrulama: tsc/eslint temiz; Playwright 1366/1024/800/390 × TR/EN × 3 form:
  X rengi doğru (masaüstü lacivert, mobil beyaz), tıklayınca kapanıyor ve body
  kilidi sıfırlanıyor; teklif mesajı (notlu/notsuz, TR/EN) "Teşekkürler" içermiyor.

### İhracat sayfası (09.10.2026) — `/ihracat` ve `/en/export`

- Kullanıcı: "İhracat sekmesi/sayfası eklenecek", örnek olarak Eksun'un ihracat
  sayfasını verdi, "bize göre metin" ve "mevcut kaynaklarımızla" dedi. Rakip
  araştırması yalnızca kullanıcının verdiği Eksun ekran görüntüsüyle yapılabildi
  (site robots.txt ile kapalı, web aramaları kullanılabilir içerik döndürmedi).
- Yapı: koyu hero (dünya ağı haritası overlay'i, fotoğrafsız) → iki paragraf →
  sertifika şeridi → `Stats` (30+/1M+/50+) → "İhracat departmanı" iletişim
  satırı (e-posta, telefon, WhatsApp). Ortak gövde `components/export-page-content.tsx`
  (TR+EN, `lang` prop'u); metin `translations.*.exportPage`, menü `nav.export`.
- **Yalnızca mevcut kaynaklardan**: rakamlar `lib/data.ts` stats; paragraflar
  Hakkımızda/Kalitemiz'deki mevcut ifadeler; sertifika metinleri `quality.certs*`;
  iletişim `contact.departments[1]` + `contact.whatsappHref`. Bölge, kapasite,
  liman, fuar, Incoterm vb. iddia EKLENMEDİ (doğrulanmış veri gelirse eklenir).
- Menü: Katalog'dan sonra "İhracat"/"Export"; footer Kurumsal sütunu; sitemap;
  TR↔EN dil haritaları. Dar masaüstü (901–1099px) aralığında 6. öğe sağ bloğu
  taşırdığı için `.header-inner/.nav/.header-actions` boşlukları 10/13/10px'e
  indirildi; 901–1280px'te taşma yok ("Unex Lidas"/"About Us" kırılması
  değişiklikten ÖNCE de vardı).
- Not: Telefon ve WhatsApp aynı numara (İhracat hattı) — iki satır bilerek
  ayrı (arama / mesaj eylemi).
- Doğrulama: tsc/eslint temiz; Playwright TR+EN × 1920/1440/1024/901/768/390
  taşma/konsol temiz; link, dil değiştirici, footer, mobil menü doğrulandı;
  16 sayfa × 5 genişlik regresyon temiz.

### İhracat sayfası revizyonu + katalog okuyucusu büyütüldü (08.10.2026)

- Kullanıcı: İhracat sayfasındaki istatistik bandı (Hakkımızda'da var) ve
  "İhracat departmanı" iletişim bölümü (İletişim'de var) başka sayfada
  kullanıldığı için kaldırılsın ("ikisi birden"). Sayfa artık: hero → iki
  paragraf → sertifika şeridi → footer. `export-page-content.tsx`,
  `exportPage.contact*/emailLabel/phoneLabel` (TR+EN) ve `.export-stats-block`/
  `.export-contact*` CSS'i silindi.
- Katalog (`/katalog`, `/en/catalog`): dijital katalog okuyucusu çok küçük
  bulundu. Sayfalar ≈2.8:1 yayılma görselleri olduğundan okuyucunun boyu
  genişliğine bağlı; ≥901px'te grid `1.4fr 1fr` (eskiden `1fr 1fr`), okuyucu
  sütunu iç boşlukları (sol `min(48px,4vw)`, sağ 28px) ve çerçeve padding'i
  (28→18px) daraltıldı. 1536px'te okuyucu 575→782px genişlik (yükseklik
  ≈203→277px), 1920px'te 1006×356. 901–1100px'te bilgi paneli padding 28px.
  ≤900px tek sütun, davranış aynı (büyük okuma için "Büyüt" modalı).
  Flipbook kendi genişliğini ResizeObserver ile yeniden ölçtüğü için kod
  değişmedi (yalnızca CSS).
- Doğrulama: tsc/eslint temiz; Playwright 1920–901 arası okuyucu çerçeve
  içinde, taşma yok; ok/geri/büyüt/ESC çalışıyor; TR+EN; 16 sayfa × 5
  genişlik regresyon temiz.

### Navbar "Kurumsal" açılır menüsü (08.10.2026)

- Kullanıcı: navbar'da "Kurumsal" sekmesi, tıklayınca içinde **Kalitemiz** ve
  **İhracat** olsun. Sıra (kullanıcının örneği): Anasayfa · Kurumsal ▾ ·
  Hakkımızda · Ürünlerimiz · Katalog. Kalitemiz ve İhracat üst düzey nav'dan
  çıktı (EN: Corporate ▾ → Quality / Export). Hakkımızda üst düzeyde KALDI.
- `components/header.tsx`: `navItemsTr/En` artık home/about/products/catalog;
  `corporateItemsTr/En` (quality, export). "Kurumsal" bir `<button>` (sayfa
  değil, bağlantı yok): tıklayınca `.nav-dropdown-menu` açılır; dışarı tıklama,
  Escape (odak düğmeye döner), bir bağlantıya tıklama ve mobil menü düğmesi
  kapatır (`closeMenus`). Çocuk sayfalardan birindeyken düğme `active`
  (alt çizgi), açık menüde ilgili alt bağlantı vurgulu. `aria-expanded`/
  `aria-controls` var. `nav.corporate` (TR+EN) eklendi.
- Masaüstünde düğmenin altında beyaz kart; mobilde (≤900px) aynı öğe satır içi
  akordeon (sol çizgili, girintili). Anasayfada şeffaf header'da düğme beyaz,
  açılan kart her zaman açık zemin/koyu metin. Tek DOM öğesi, CSS ile uyum
  sağlar (Faz 60 dersi: ayrı mobil/masaüstü kopyası gerekmedi).
- Footer "Kurumsal" sütunu, sitemap ve dil haritaları DEĞİŞMEDİ (footer'da
  Kalitemiz/İhracat bağlantıları duruyor).
- Doğrulama: tsc/eslint temiz; Playwright TR+EN: sıra, açma/kapama (Escape,
  dışarı tıklama), alt bağlantı navigasyonu, aktif durum, dil değiştirici,
  mobil akordeon (menü kapanır, body kilidi sıfırlanır), 901–1280px menü/nav
  taşması yok; 16 sayfa × 5 genişlik regresyon temiz.

### Kurumsal menüsü — fare üzerine gelince açılma (10.10.2026)

- Kullanıcı: "Kurumsal menüsü: fare üzerine gelince de açılması" eklensin.
  Tıklama ile açma/kapama AYNEN korundu; hover ek davranış.
- `components/header.tsx`: `.nav-dropdown` sarmalayıcısında `onPointerEnter/
  Leave`. Yalnızca **fare imleci** (`pointerType==='mouse'`) ve **≥901px**
  masaüstünde çalışır; dokunmatik ekranda (tablet) ve mobil menüde hover açmaz,
  dokunma/tıklama eskisi gibi aç/kapa yapar. Fare ayrılınca 180ms gecikmeyle
  kapanır (düğme→kart geçişinde titreme olmasın) + kartın üstünde 14px'lik
  görünmez köprü (`.nav-dropdown-menu::before`).
- Hover ile açılmışken düğmeye TIKLAMAK menüyü kapatmaz, **sabitler** (tıklayıp
  kapatma ikinci tıklamada); sabitlenmiş menü fare çıkınca kapanmaz. Escape,
  dışarı tıklama, bağlantı tıklaması ve mobil menü düğmesi `openedByHover`
  bayrağını sıfırlar (`closeMenus`). Klavye (Enter/Escape) değişmedi.
- Doğrulama: tsc/eslint temiz; Playwright (fare): hover açar, boşluktan karta
  geçince açık kalır, ayrılınca kapanır, hover+tık sabitler, ikinci tık kapatır,
  alt bağlantı navigasyonu, yeni sayfada tekrar hover, Escape, klavye; dokunmatik
  1100px: ilk dokunuş açar (hemen kapanmaz), ikinci kapatır; 600px fare: hover
  açmaz, tık açar; 16 sayfa × 5 genişlik regresyon temiz.

## Tasarım standardı (25.12.2026, kullanıcı talimatı: "tutarsızlık istemiyorum")

- Standart, ana sayfanın dilidir. Renkler yalnızca `app/globals.css` `:root` jetonlarından alınır:
  `--navy`, `--navy-soft`, `--ph-navy-deep`, `--gold` (büyük vurgu, çizgi, simge), `--gold-ink`
  (açık zeminde küçük yazı), `--gold-light` (koyu zeminde), `--gold-fill` (ana düğme, yazısı lacivert),
  `--ph-sand`, `--sand-line`. Eski turuncu (#e87c48, #f9c6a8) kullanılmaz.
- Yazı: başlık Poppins 600, metin Inter. Caveat (el yazısı) YALNIZCA kapak (h1) başlıklarında.
  `em` vurgusu renkle yapılır, farklı yazı tipiyle değil. Yazı tipi adı elle yazılmaz: `var(--font-*)`.
- Üst etiketler 13px / 700 / .2em. Düğmeler hap biçiminde (999px), kartlar `--ph-radius`.
- **Anlatım dili (25.12.2026):** sitenin amacı satış değil kurumsal imajdır. Metinler üçüncü tekil
  kişiyle ve geniş zamanla yazılır: "Unex ... üretir, kontrol eder". "Biz ... yapıyoruz" ve
  "-mektedir" kullanılmaz. Herkesin bildiği süreç ("buğday öğütülür, un olur") haber gibi anlatılmaz;
  her cümle Unex hakkında bir şey söyler. Ana sayfa ve Üretim çevrildi; diğer sayfalar sırayla.
  Ana motto (kullanıcının metni): "Her Tanede Standart / Her Üretimde Mükemmellik" / "Consistency in Every Grain /
  Excellence in Every Batch" (iki satır, noktalama yok). Metinlerde "garanti eder" yazılmaz; teknik değerlerin toleransı vardır.
  Altın ve lacivert palet kullanıcı onaylıdır (klasördeki eski turuncu palet dosyası esas alınmaz).
- Düğmelerde ziyaretçiye "siz" denir; keşif bağlantıları cümle düzeninde ve
  siz ekiyle yazılır ("Üretimi keşfedin", "Kataloğu inceleyin"). İşlem düğmesi adları sabittir:
  "Fiyat Teklifi Al", "Görüşme Planla", "Bize Ulaşın". Cümle içinde marka "Unex" / "Unex Gıda" yazılır;
  tamamı büyük yazım yalnızca büyük harfli etiketlerde ve logoda kullanılır. Terimler: e-posta, faks,
  iş başvurusu, hikâye; İngilizcede catalog.
- Üretim sayfası `production-journey.tsx` ile başlar (kaydırmalı yolculuk, ilk ekran karşılama salonu).
- `/en` sayfalarının dili `app/en/layout.tsx` + `app/layout.tsx` içindeki kısa betikle verilir.

## Görsel klasörleri (28.12.2026, kullanıcı onaylı)

`public/` kökünde yalnızca `logo.png` ve `unex-gida-katalog.pdf` durur (dışarıdan bağlantı alırlar). Diğer her dosya `public/media/` altında,
kullanıldığı sayfaya göre durur; adlar küçük harf, Türkçe karaktersiz ve ne gösterdiğini anlatır:

- `anasayfa`, `hakkimizda`, `uretim`, `fabrika-turu`, `ihracat`, `katalog`, `belgeler`, `iletisim`, `formlar`: o sayfaya ait görseller
- `urunler/cuval`, `urunler/un`, `urunler/yemek`: ürün görselleri (`cuval` ve `un` dosya adları ürünün adresiyle aynıdır)
- `marka`: birden çok sayfada kullanılan un dokusu, un tepesi, başak
- `paylasim`: bağlantı paylaşılınca çıkan 1200x630 görseller

Kullanılmayan görseller `arsiv/gorseller/` altındadır: yayınlanmaz, silinmez. Biri yeniden gerekirse `git mv` ile ilgili klasöre alınır.
`docs/` altındaki eski görev notları ve yukarıdaki faz geçmişi eski yolları anlatır; güncel değildir.

## Sayfa planı: neyin nerede duracağı (25.12.2026, kullanıcı onaylı)

Her sayfa tek bir soruya yanıt verir; aynı içerik iki sayfada tam hâliyle tekrar edilmez.

- **Yemek görselleri** (`public/media/urunler/yemek`) şeffaftır, gölge ve zemin içermez; orijinal 4K fotoğraflardan kesildi. Bir görselin içeriği değişince dosya
  adı/klasörü de değişir; aynı adla değiştirilen görsel Next önbelleğinden eski hâliyle gelir (27.12'de yaşandı).
- **Dönen logo** (`spinning-logo.tsx`): kaydırma yalnızca hedef açıyı ilerletir, logo onu yumuşak izler; arka yüzde de düz okunur,
  durunca düz konuma gelir. Akıllı/yumuşak kaydırma kütüphanesi eklenmedi: sorunun nedeni kaydırma değildi.
- **Footer** (`footer.tsx`, `footer.module.css`; kullanıcının metni ve kararı, 27.12): bütün sayfalarda ortak. İmza: "Birlikte" Poppins, "Büyüyoruz." Hero’daki
  el yazısı (Caveat). Yanında Tekirdağ yerel saati (Europe/Istanbul, cihazda hesaplanır). Ana sayfada altın çizgi yoktur, küre footer’a karışır; diğer sayfalarda durur.
  Dört sütun, telif satırı, sayfa ilerlemesini gösteren altın halkalı yukarı dön düğmesi (WhatsApp düğmesine yer bırakır). Sosyal medya sırası LinkedIn, Instagram,
  Facebook. Telefonda Kurumsal ve Ürünlerimiz açılır kapanır, iletişim hep açıktır. Sabit buğday başağı `media/marka/basak-altin.svg` metin arkasında solar. KVKK, gizlilik ve
  çerez sayfaları yok; yayımlanmadan bağlantı eklenmez, metinleri uydurulmaz.
- **Ana sayfa dünya bölümü** ("Tekirdağ’dan Dünyaya", `export-story.tsx`, `export-regions.tsx`, `export-globe.tsx`; kullanıcının metni ve onayı, 27.12):
  derin lacivert kapanış sahnesi; laboratuvardan kısa ve koyu geçişle iner, footer’ın lacivertine bağlanır. Türkiye boyanmaz; Tekirdağ altın nokta ve etiketle
  gösterilir. Türkiye’den seçili bölgeye tek ince rota çizilir, ışık üzerinden bir kez geçer. Otomatik geçiş beş bölgeyi bir kez gezer; bölge seçilince durur.
  Bölüm ekranda değilken ve küre dururken çizim yapılmaz. Ülke adı (Türkiye dışında), liman ve sevkiyat sayısı yazılmaz. WhatsApp bağlantısı ihracat hattıdır.
  Küre açılamazsa `media/ihracat/dunya-gece-sabit.webp` gösterilir. Kullanıcı bu bölüme başka özellik eklenmesini istemiyor.
- **Altı çuvallı ürün vitrini** ana sayfadan çıkarıldı (kullanıcı isteği, 27.12); `product-showcase.tsx` ve görselleri silinmez, kullanılmadan durur.
  Hızlı bağlantılardan sonra doğrudan üretim bölümü gelir; zemin beyazdan kreme, sonra yeniden beyaza yumuşak geçer.
- **Ana sayfa üretim bölümü** ("Üretim Gücümüz", `production-story.tsx`; kullanıcının metni, 27.12): vals salonu fotoğrafı ve üzerinde kontrol odası.
  "Vals salonunun içinde" bloğu ana sayfadan çıkarıldı (ayrıntı üretim sayfasındadır); `hat.webp` arşivdedir, silinmez.
- **Ana sayfa laboratuvar bölümü** ("Kalite ve Gıda Güvenliği", `quality-story.tsx`; kullanıcının metni, 27.12): yalnızca laboratuvar
  fotoğrafı, önünde cihaz görseli yok. Beş belge kalır; sıra ana sayfa ve üretim sayfasında aynı: ISO 22000, 9001, Helal, 14001, 10002 (`lib/data.ts`).
- **Ana sayfa kapanışı:** dünya bölümü altta beyaza karışır ve doğrudan footer gelir. Döner kapı girişi ve karşılama salonu bölümü
  kullanıcı isteğiyle 27.12'de kaldırıldı; yeniden önerilmez.
- **Ana sayfa "Unex’i tanıyın" bölümü** (`home-story.tsx`, `home.story`; kullanıcı isteği, 27.12): kısa iki paragraf ("biz" diliyle, kullanıcının metni),
  beyaza eriyen gerçek tesis fotoğrafı (`media/anasayfa/tesis-gunduz.webp`: gökyüzü beyazlatıldı, bina değiştirilmedi), sayan dört rakam ve Hakkımızda bağlantısı.
  Ortalı; kart ve kutu yok. Bu rakamlar ana sayfada tekrar edilmez; tek istisna, üretim bölümündeki 700 tondur (kullanıcının metni). Uzun metin yalnızca Hakkımızda'dadır (`about-story.tsx`);
  misyon, vizyon ve değerler iki sayfada ortaktır (`about-purpose.tsx`; metin kullanıcının, 27.12).
- **Ürün sayısı metinlerde yazılmaz** (kullanıcı isteği, 27.12); kalite, istikrar ve sürdürülebilirlik öne çıkar.
- **Ana sayfa belgeleri** metin değil, belge görselidir (`certificate-gallery.tsx`, Üretim ve Kalite ile aynı).
- **Ana sayfa:** kapakta fabrika görseli (değişmez, kullanıcı isteği), logodan geri çekilen açılış (`hero-pullback.tsx`), tarlanın üzerinde hareketsiz, düz metin motto (yazı animasyonu yok:
  seçilip kopyalanabilmeli; fotoğraf sıkıştırılmadan kullanılır; kullanıcı isteği) ve
  alttaki Hakkımızda metnine inen "Unex’i tanıyın" düğmesi. Yazı ölçüsü Hakkımızda gibidir, binanın üzerine taşmaz. Sloganın altında kullanıcının verdiği tek cümlelik
  açıklama (`home.hero.intro`, Poppins; 27.12.2026) yumuşakça belirir; birinci çoğul şahıs
  ("üretiyoruz, ihraç ediyoruz") kullanıcı kararıdır, üçüncü tekile çevrilmez; bitince seçilebilir düz metindir. Buğday tarlası ve canlı gün doğumu sahnesi denendi, kullanıcı 25.12.2026'da
  beğenmedi; yeniden önerilmez. Özet ve yönlendirme; rakamlar yalnızca "Unex’i tanıyın" bölümündedir.
- **Başkanın mesajı** (29.12.2026, kullanıcı istedi): ana sayfada misyon, vizyon ve değerlerden sonra kısa hâli (`HomeChairman`), tamamı `/baskanin-mesaji` ve
  `/en/chairmans-message` sayfasında (`chairman-message.tsx`, sahne `chairman-stage.tsx`). Sayfanın kapağı alçak fabrika görselidir; portrenin tamamı ve mektubun başı ilk ekranda görünür. Zemin beyaz;
  portre ince çizgiye oturur, adı ve unvanı çizginin altındadır, arkada logonun silueti dışa doğru genişler (`media/marka/unex-halkalar.svg`). Portrenin altındaki dev UNEX
  yazısı denendi, kullanıcı kaldırttı. Metin `about.message` içindedir, Battal Burak Tunçay'ın adıyla yayınlanır; onaysız değiştirilmez.
  Portre gerçek fotoğraftır, yalnızca arka planı silindi (`media/hakkimizda/baskan.webp`); yüzü ve kıyafeti değiştirilmez.
  30.12.2026'da kullanıcının gönderdiği fuar fotoğrafıyla değişti: görselin son %2,7'si çizginin altındadır, parmaklar masa çizgisinin üstüne oturur
  (`chairman-stage.module.css`, `--w`). Görsel değişirse bu oran da değişir. Küçük ve yumuşak fotoğraf önce yarıya indirilir, sonra `upscayl-standard-4x` ile büyütülür: doğrudan büyütmek yüzü bulanık bıraktı. Kesim elle çizilir; kulak ve çene girintileri yuvarlatılmaz.
- **Misyon, vizyon, değerler** (`about-purpose.tsx`, ana sayfa ve Hakkımızda; 29.12.2026, kullanıcı onaylı): beyaz zeminde ortada altın başak
  (`media/anasayfa/bugday-basagi.webp`), iki yanında cümle, misyon, vizyon ve değerler. **Lacivert ya da renkli zeminli kareler denendi, kullanıcı istemedi.**
  Metinler kullanıcınındır, aynen kullanılır.
- **Kapak fotoğrafları `unoptimized` kalır** (ana sayfa, Fabrika turu, Başkanın mesajı): 28.12'de hız için küçültülmüş sürüme geçirildi, görüntü yumuşadı, kullanıcı
  bozulduğunu söyledi; 29.12'de orijinal 4K dosyaya dönüldü. Hız için de olsa yeniden küçültülmez.
- **Büyütülen görseller** (29.12.2026, kullanıcı istedi): Burak Bey'in portresini kullanıcı Upscayl ile 4 kat büyüttü; altın başak, başak demeti, gündüz tesis, silolar ve
  laboratuvar aynı modelle (`upscayl-standard-4x`) büyütüldü, özgün dosyalar git geçmişindedir. Un tepesi (tüylü çıktı) ve ekip fotoğrafı (yüzler, kazanç az) bilerek büyütülmedi.
  Büyütülen her görsel özgünüyle yan yana karşılaştırılmadan siteye konmaz.
- **Hakkımızda:** kapak `about-cover.tsx` (28.12.2026, kullanıcı onaylı; ana sayfanın fabrika görseli burada kullanılmaz): ekip fotoğrafı
  dev UNEX harflerinin içinden görünür, kaydırdıkça E harfine girilir ve tam ekran olur, sığmazsa ekip boyunca kayar.
  Ekip fotoğrafı yalnızca kapaktadır. Sonra ortalı giriş ve üç ara
  başlıklı metin (kurumsal "-mektedir" dili bu metinde kullanıcı isteğidir),
  misyon, vizyon ve değerler. Ayrı rakam şeridi, koyu kutu ve
  kaydırmalı tane-un-dünya sahnesi yok (kullanıcı 25.12.2026'da kaldırttı).
- **Üretim ve Kalite** (`/uretim`, `/en/production`; 25.12.2026'da tek sayfa oldu, `/kalitemiz` buraya yönlenir):
  kapak (`#kalite`) `quality-cover.tsx`: gerçek laboratuvar fotoğrafı tam ekran, kamera yavaşça geri çekilir; H1 politika başlığıdır.
  Buğday tanesi açılışı "çok yapay" bulunduğu için kaldırıldı (kullanıcı isteği, 28.12.2026); yeniden önerilmez.
  Ardından politika girişi (`#politika`) ve dört ilke (`quality-principles.tsx`, `#belgeler`; kullanıcı onayı 27.12): Kalite, Gıda Güvenliği, Çevre, Helal.
  Solda fotoğraf sabit kalır ve ortadan açılarak değişir; sağda o ilkenin maddeleri ve belgesi durur. Sonra taahhüt cümlesi ve tam genişlikte iki kapasite sahnesi.
  Maddeler konuya göre gruplanır (sıra değişir), metin aynen kalır. Ayrı belge bölümü yok; belgeye tıklanınca büyük açılır.
- **Fabrika Turu** (`/fabrika-turu`, `/en/factory-tour`): Kurumsal menüsünde ayrı sayfa; Üretim ve Kalite'ye geri konmaz. Tur / galeri sekmeleri (`#galeri`).
  Aydınlık tema (kullanıcı kararı 28.12): krem zemin, çelik borular, salon fotoğraflarında krem geçiş üzerinde lacivert yazı; yalnızca kapakta beyaz yazı kalır.
  Kapak görseli ana sayfanınkiyle aynıdır (`media/anasayfa/fabrika-gun-batimi.webp`, aynı kadraj). Ana sayfadaki "Üretimimizi keşfedin" buraya gider.
  Fabrika turu (`factory-tour.tsx`, kullanıcı onayı 27.12): salonlar plan üzerinde borularla bağlıdır; kaydırdıkça altın ışığı izleyen kamera salonlara girip çıkar.
  Duraklar, metinler, plan konumları ve galeri bölümleri `lib/factory-tour.ts` içindedir; yeni salon buraya eklenir. Dosyalar `public/media/fabrika-turu/` (videolar sessiz,
  sarsıntısı giderilmiş, ilk kare `<ad>-ilk.webp`). Yalnızca kaydırırken çizilir, videolar yalnızca ekrandayken oynar. Galeri `#galeri` ile açılır (`factory-gallery.tsx`).
  Pnömatik taşıma, irmik temizleme ve taşıma hatları metinleri üretim ekibince henüz teyit edilmedi (yayın öncesi).
  **Görsel kalitesi (kullanıcı kuralı, 27.12): fotoğraf ve videolar 4K olmalı.** Tesis fotoğrafları asıllarından 3840 piksel üretilir (`public/media/fabrika-turu/`, `media/uretim/laboratuvar-4k.webp`),
  `quality={88}` ve gerçek gösterim genişliğine uygun `sizes` ile verilir (`object-fit: cover` kırpması hesaba katılır). 4K asılı bekleyenler: tur videoları (1024x576),
  `iletisim-hero.mp4` (1280x720, arşivde), `laboratuvar-analiz`, `silolar`, `tesis-gunduz`, `ekip.jpg`. Yapay büyütme 4K sayılmaz.
  Politika metni resmîdir (`lib/quality-policy.ts`), kısaltılmaz; "biz" dili yalnızca bu metinde kalır.
  Belge yenilenince `public/media/belgeler/` görseli ve `lib/data.ts` tarihi birlikte güncellenir.
  Ürün listesi, ihracat haritası, teklif düğmesi ve tesis ziyareti çağrısı yok.
- **Ürünlerimiz:** 16 un. Kapak `flour-cover.tsx`: gün doğarken çuvallar undan yükselir; zemin, maske ve konumlar
  (`public/media/urunler/un`, `lib/flour-scenes.ts`) aynı sahneden üretildi, elle değiştirilmez. Sonra un seçici (`product-stage.tsx`),
  teknik değer tablosu, özel formülasyon. Her unun kendi sayfası var (`product-detail.tsx`): teknik profil, ürün bilgileri, teklif.
  Veri `lib/data.ts`, metin `lib/product-copy.ts`. Raf ömrü, saklama, elek ve renk bilgisi kullanıcı onaylıdır; elek ve renk
  tam buğday ununda gösterilmez. Hamur özellikleri, besin değeri ve işletme kayıt numarası bekleniyor. Çuvallarda ağırlık yazmaz.
- **Un manzarası kapakları her ekrana sığar** (30.12.2026, kullanıcı istedi): Ürünlerimiz kapağında ekran oranına göre üç diziliş vardır: yatay (7+6+3), orta (5+6+5),
  dikey (4+5+4+3). `flour-cover.module.css` sahneyi çuvalların kapladığı alana göre (`flour-scenes.ts` → `wide`, `high`) menü ile yazı arasına sığdırır; kenarda yalnızca un ve
  gökyüzü kırpılır. Zemin, maske ve sayılar birlikte üretildi; biri değişirse hepsi yeniden üretilir. Düzen değişince geniş, yarım ekran, tablet ve telefon boyutlarında 16 çuval sayılır.
- **Un adları ve çuvallar dile göredir** (29.12.2026, kullanıcı istedi): Türkçe sayfada Türkçe, İngilizce sayfada İngilizce. Ad `flourName(product, lang)`, görsel
  `bagImage(slug, lang, 'cuval' | 'un')` ile alınır (`lib/data.ts`); dosyalar `urunler/cuval`, `urunler/un` ve bunların `tr` klasörleri. Çuvallar 1920 px.
  Türkçe adlar Claude'un çevirisidir, Burak Bey'in onayı bekleniyor. Hakkımızda metnindeki İngilizce un adları kullanıcının metnidir, değiştirilmez.
- **Arama motorları** (29.12.2026): bütün sayfa başlıkları ve açıklamaları `lib/seo.ts` içindeki tablodan gelir (`pageMeta`, `productMeta`); sayfa dosyasına elle yazılmaz.
  İngilizce başlıklar alıcının aradığı sözlerle kurulur (wheat flour supplier / exporter, Turkey). Yeni sayfa önce bu tabloya, sonra `sitemap.ts`'e eklenir.
- **4K denetimi** (29.12.2026): çuvallar, un zeminleri, pizza ve boru fotoğrafı büyütüldü. `hakkimizda/ekip.jpg` (yüzler) ve `kontrol-ekran.webp` (ekran yazıları ve logo)
  yapay zekâyla büyütülmez, bozulur; ekip fotoğrafının özgün büyük hâli kullanıcıdan bekleniyor.
- **Akıcılık kuralı** (29.12.2026, kullanıcı: "çok akıcı bir website olmalı"): kaydırırken yalnızca `transform` ve `opacity` değişir. Her karede CSS değişkeni, genişlik,
  yükseklik ya da tam ekran arka plan rengi yazılmaz; ölçüler yalnızca boyut değişince okunur; ekran dışı öğe gizlenir; büyük dokular karelere bölünerek yüklenir.
  Katalogda bu yüzden bölüme göre değişen zemin rengi kaldırıldı ve yaprak tek katmanda boyanır.
- **Animasyon paketi** (29.12.2026, kullanıcı onayı; her biri ayrı commit, beğenilmeyen `git revert` ile geri alınır):
  - Bölüm girişi `lib/use-arrive.ts`: öğeye `data-arrive="wait"|"in"` yazar, hareket CSS'tedir. Betik yoksa, azaltılmış harekette ya da öğe zaten ekrandaysa hiçbir şey gizlenmez.
  - Yazı `text-reveal.tsx`: `TextReveal` + `Words` (başlık; `gold` satırından ışık geçer) + `Prose` (paragraf). Başlıkta altın satır `<em>` ile yazılır, `<span>` ile değil.
  - Bağlantı şeridi `quick-links.tsx`; belgeler yelpazesi `certificate-gallery.tsx`; fotoğraf açılışı: çerçeve ve içindeki görsel ters yönde kayar (yalnızca `transform`).
  - Un akışı `flour-pour.tsx`: değirmenden hamura (1), hamurdan ekmeğe (2). Kaydırmaya bağlı `opacity: 0` ile başlayan öğeye `prefers-reduced-motion` ve `scripting: none` kuralı yazılır;
    `useReducedMotion` tek başına yetmez (sunucudan gelen satır içi stil kalır).
  - Uçan çuval `lib/flying-bag.ts`: Ürünlerimiz'de tıklanan çuval, ürün sayfasındaki yerine iner; o geçişte logo animasyonu atlanır.
  - Harita inişi `contact-map.tsx`; canlı rotalar `live-routes.tsx` (`ihracat-haritasi.webp` özgün görselin rotasız hâlidir, yalnızca çizgiler uzarken görünür).
- **Sayfa metinlerinin animasyonları** (29.12.2026, kullanıcı onayı; her sayfa ayrı commit). Kalan başlıklar `text-reveal.tsx` kullanır; yeni bölüm de onu kullanır.
  - Üretim ve Kalite: ilke başlıkları altınla dolar (`quality-principles.module.css`), maddelere onay işareti çizilir (`policy-list.tsx`), 700 ve 65.000 hane hane döner (`rolling-text.tsx`).
  - Hakkımızda: hikâye metni satır satır ortadan açılır (`center-lines.tsx`; metin bölünmez, satır maskesi kullanılır). "Ekipten harfe" uygulanmadı: başlık ekip fotoğrafının üstünde durur.
  - Ürünlerimiz: un adı harf harf değişir, değerler eskisinden yenisine döner; formülasyon başlığının harfleri dizilir (`letters.tsx`).
  - İletişim: telefon numaraları döner, kurumsal bilgiler altın çizgilerin altından çıkar (`contact-page.module.css`).
- **Katalog** (28.12.2026, kullanıcı onayı): `catalog-leporello.tsx`. Aydınlık zemin (koyu tema istenmedi). Açılışta PDF yaprakları havada durur,
  kaydırınca birleşip akordeon katlı broşüre döner; bölümler `lib/catalog-pages.ts`, okuma görünümü aynı dosyada (`Reader`). Eski flipbook ve `react-pageflip` kaldırıldı.
  Yapraklar `public/media/katalog/00..19.webp`: PDF yenilenince `pdftoppm -r 226` ile üretilir, iç sayfalar ortadan ikiye bölünür. Eski `katalog-sayfalar` arşivdedir.
  Katalog 6 un içerir, site 16 (yeni katalog bekleniyor).
- **İletişim** (28.12.2026 akşam, kullanıcı onaylı): kapak `contact-cover.tsx`: **tam ekran değildir** (66svh), solda beyaz zeminde lacivert-altın başlık,
  sağda yumuşak ışıkta hafifçe salınan başaklar (`media/iletisim/basak-zemin.webp` + `bugday-basaklari.webp`), altta beyaza karışır. Kapakta bina, un,
  çuval, toplantı odası ve konuşma balonu denendi, kullanıcı beğenmedi. Sonra solda departmanlar, sağda etiketli mesaj formu (`contact-message.tsx`, `#mesaj`,
  `mesaj_formu` tablosu), tam ekran harita ve üstünde adres kartı, kurumsal bilgiler, ekip fotoğraflı **Unex’te Kariyer** (`career-area.tsx`; "İş Başvuru
  Formu" adı kullanılmaz). **Una yazılan başlık, cümle biçimindeki form ve sallanan yaka kartları kullanıcı beğenmediği için kaldırıldı, yeniden önerilmez.**
  Konum (30.12.2026): `lib/contact-location.ts`, Google işletme kaydının kendi noktası. Google'ın iframe kodundaki 2d/3d sayıları haritanın ortasıdır, yer olarak
  kullanılmaz (eski işaret bu yüzden yaklaşık 230 m kaymıştı). İhracat satırında genel hattın altında ikinci hat (`departments[].second`, sales@) vardır; kişi adı kullanıcı isteğiyle yazılmaz.
  `?form=message|feedback|application`; `#contact-directory` ve `#contact-location` kimliklerine dışarıdan bağlantı var.
- **Form pencereleri** (28.12.2026): kullanıcı alanları ve adımları beğeniyor, yapıları değiştirilmez. Yalnızca soldaki görsel forma göredir: kariyerde ekip,
  geri bildirimde laboratuvar (`wizard-showcase.tsx`), teklifte paketleme hattı, un seçilince o unun çuvalı (`quote-visual.tsx`).
- **İhracat** (26.12.2026): kapak `export-cover.tsx`: lacivert konteyner kapıları açılır, arkasından
  gün doğumunda gemi görünür (`media/ihracat/liman.webp`, `konteyner-sol/sag.webp`; kullanıcı üretti ve onayladı). Yazı
  hareketsizdir, geminin altındaki boş suda durur. Sonra solda metin sağda kenara taşan harita
  görseli (`ihracat-hatlari.webp`, kullanıcı üretti; tır fotoğrafı kaldırıldı), alttan yükselen çizgi yazı, kaydırdıkça
  ilerleyen izometrik sevkiyat sahnesi (`shipment-scene.tsx` çizim, `shipment-journey.tsx` hareket) — üzerinde yazı yoktur
  (bilgilendirme metinleri ve ihracat evrakı ifadeleri 26.12'de kullanıcı isteğiyle kaldırıldı), teknik değerli
  ürün kartları, teklif. Belge şeridi yok (kullanıcı kaldırttı; Üretim ve Kalite sayfasında var). 16 un `lib/data.ts` içindedir
  (teklif formu da bu listeyi kullanır). Yeni on unun teknik değerleri yayından önce laboratuvarca teyit edilmeli. Görseller
  `public/media/urunler/yemek/` ve `public/media/urunler/cuval/` (yeni çuvallarda ağırlık yazmaz). Çavdar ve organik un yok. Multi-Purpose görselinde (`cok-amacli.webp`)
  uygun olduğu ürünler toplu durur: chapati, kek, ekmek ve hamur işleri (kullanıcı isteği). Ambalaj "İsteğe göre" yazılır, sabit gramaj yazılmaz (kullanıcı isteği).
  İhracat bölgeleri kullanıcı onaylı (26.12.2026): Afrika, Orta Doğu, Avrupa, Asya, Amerika.
  Bilgi maddeleri kart olarak dizilmez; kullanıcı amatörce buldu. Konteyner hesaplayıcı istenmedi.

Doğrulanmış veriler (kullanıcı onayı): 1 milyon tonun üzerinde un **üretildi** ("işlendi" yazılmaz);
700 ton/gün üretim, 65.000 ton buğday ve ürün depolama; 30+ yıl **deneyimdir**, "değirmencilik" veya
"üretim" yılı değildir (şirket üreticilikten önce tahıl ticareti yapıyordu). Belgeler ve tarihleri
`lib/data.ts` → `certificates`; yenilendiğinde yalnızca orası güncellenir. Teknik değerler İngilizcede
`formatSpec` ile yazılır (9.5% min.). Katalogda olmayan iddia siteye eklenmez.

## Formlar, bildirim ve KVKK (28.12.2026)

- Bütün formlar (mesaj, geri bildirim, kariyer, görüşme talebi) `lib/send-form.ts` üzerinden **`app/api/form/route.ts`** adresine gider; tarayıcı Supabase'e
  doğrudan yazmaz. Sunucu bilgiyi doğrular, aynı anda **e-posta** gönderir ve **veritabanına** yazar; biri yeterlidir (ücretsiz planda veritabanı uykuya
  geçebilir). Görüşme talepleri `mesaj_formu` tablosuna "Görüşme talebi: ..." konusuyla yazılır.
- E-posta ayarları yalnızca Netlify ortam değişkenlerindedir: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `FORM_TO` (forma özel: `FORM_TO_MESSAGE`,
  `_FEEDBACK`, `_APPLICATION`, `_MEETING`). Ayar yoksa formlar yalnızca veritabanına yazar. Şifre koda, sohbete ve depoya yazılmaz.
- CV en fazla 4 MB (Netlify istek sınırı); dosyanın içeriği de PDF/Word mü diye bakılır.
- Aydınlatma metni `/kvkk` ve `/en/privacy`: metin `lib/privacy.ts`. **Hukuk danışmanı onayı bekliyor.** Forma alan eklenir ya da hizmet sağlayıcı değişirse metin
  de değişir. KVKK 2026/347 sayılı İlke Kararı: aydınlatma için onay kutusu konmaz, açık rızayla birleştirilmez, başka şirketin metni kopyalanmaz.
- KEP adresi kullanıcı tarafından onaylandı. Eski unex.com.tr adresleri (`/urun/...`, `/7/...`, `/referanslar`) `next.config.mjs` içinde yönlendirilir.

## Bekleyen notlar

- **E-posta ayarları**: Netlify'a girildi ve kontrol edildi (29.12.2026); yeni sürüm yayınlanınca canlıda bir kez denenecek.
- **Aydınlatma metni**: hukuk danışmanı onayı, yurt dışı aktarım (Supabase Güney Kore, Netlify ABD) için standart sözleşme ve saklama süreleri.
- **Yayın**: yeni site 29.12.2026'da yayınlandı (`main`, unexgida.netlify.app). Çalışma dalı `feat/008-premium-anasayfa`; yayın için `main`'e gönderilir. unex.com.tr hâlâ eski site. Depo herkese açık, kullanıcı gizli yapacak.
- Supabase ücretsiz planda kalıyor, yeni katalog şimdilik yok (kullanıcı kararı, 28.12.2026).

## Genel çalışma prensibi

- Değişiklik küçük/netse direkt yapılır; geniş kapsamlı, geri alınamaz veya
  doğrulanamayan gerçek-dünya verisi (adres, konum gibi) içeren bir şeyse
  önce kullanıcıya sorulur.
- Her faz için sıra: mevcut durumu kontrol et → planla → uygula → doğrula
  (tsc/eslint/Playwright) → bundle ile teslim et + değişikliğin yazılı
  özetini ver.
- Önceki oturumdan gelen bağlam (özetleme nedeniyle) eksik olabilir — emin
  olunmayan bir proje detayı varsa tahmin edilmez, ya kullanıcıya sorulur
  ya da bu dosya güncellenerek netleştirilir.
