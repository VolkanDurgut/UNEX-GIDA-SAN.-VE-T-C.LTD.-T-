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
- Grup şirketi: **Unex Lidas** — ayrı bir site/marka, buraya yönlendirme
  linki planlanıyor (Revizyon Planı Faz 60).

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
- **Faz 59–62 (Grup 2, devam ediyor):** çalışma saatleri, Unex Lidas linki,
  sosyal medya ikonları, WhatsApp destek hattı — bkz. aşağıdaki "Doğrulanmış
  dış bağlantılar / bekleyen veriler" bölümü, birkaç madde kullanıcı
  cevabı bekliyor.
- Sıradaki fazların tam listesi ve önceliklendirilmesi: kullanıcının
  "Unex Gıda Revizyon Planı" adlı dokümanında (Claude Docs artifact).

## Doğrulanmış dış bağlantılar / bekleyen veriler (02.10.2026)

Sosyal medya ve grup şirketi linkleri gibi dış/gerçek-dünya verileri asla
tek bir aramaya güvenilerek yazılmaz — en az iki bağımsız arama sonucuyla
(ya da kullanıcı onayıyla) doğrulanır. Durum:

- **Instagram:** `https://www.instagram.com/unexflour/` — doğrulandı
  (birden fazla bağımsız aramada "Unex Gida San. Tic. Ltd. Şti." başlığıyla
  birlikte çıktı).
- **Facebook:** `https://www.facebook.com/unexgida/` — doğrulandı
  (`site:facebook.com unexgida` aramasında "UNEX GIDA" başlığıyla ilk
  sırada).
- **LinkedIn:** İKİ farklı aday URL bulundu, hangisinin doğru/güncel
  olduğu netleşmedi — kullanıcıya soruldu, cevap bekleniyor:
  1. `https://tr.linkedin.com/company/unex-g%C4%B1da-sanayi-ve-ticaret-limited-%C5%9Firketi`
  2. `https://tr.linkedin.com/company/unex-gida-san-ve-tic-ltd-sti`
- **Unex Lidas (grup şirketi):** GitHub'da kullanıcının kendi hesabında
  `VolkanDurgut/UNEXLIDAS` adlı bir repo var ("Unex Lidaş Tarım Ürünleri
  Lisanslı Depoculuk A.Ş. kurumsal web sitesi") ama canlı/yayındaki site
  URL'i herkese açık aramada bulunamadı. Navbar/footer linki eklemeden
  önce kullanıcıdan gerçek URL istenir — tahmin edilmez.
- **Çalışma saatleri çelişkisi:** Sitede şu an Pazartesi–Cumartesi
  08:00–18:00 yazıyor (Faz 56, kullanıcının o zamanki DOĞRUDAN talimatıyla
  yapıldı, PR #68 ile merge edildi). 02.10.2026 toplantı notunda (Revizyon
  Planı Faz 59) 08:00–**17:00** geçiyor — iki kaynak çelişiyor, kullanıcıya
  hangisinin geçerli olduğu soruldu. Netleşmeden tekrar değiştirilmez
  (gereksiz ileri-geri ile kafa karıştırmamak için).
- **WhatsApp destek hattı:** İletişim sayfasında gösterilen telefon
  `+90 282 440 08 70` bir sabit hat formatında — WhatsApp için ayrı bir
  mobil numara mı kullanılacak yoksa bu numara mı `wa.me` linkine
  bağlanacak, netleşmedi.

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
