# Bağlantı sayfası

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Ziyaretçilerin gördüğü sayfa |
| `links.js` | **İsim, açıklama, fotoğraf ve bağlantılar: sadece bunu düzenleyin** |
| `qr-panel-k7m3x9.html` | Gizli QR paneli (hiçbir yerden bağlantı verilmez) |
| `qrcode.js` | QR üretim kütüphanesi (MIT lisanslı, Kazuhiko Arase) |
| `icons.js` | Buton ikonları ve marka renkleri (Simple Icons, CC0) |
| `logo.png` | **Sizin ekleyeceğiniz** logo — kare, en az 500×500 px |
| `arkaplan.jpg` | **Sizin ekleyeceğiniz** arka plan — dikey 1080×1920 px |
| `banner.jpg` | **Sizin ekleyeceğiniz** banner — yatay 1500×500 px (3:1) |

## GitHub Pages'te yayınlama
1. GitHub'da `semalicizgidunyasi.github.io` adında **public** bir depo açın.
2. Bu klasördeki dosyaları yükleyin (önizleme PNG'leri ve bu dosya gerekmez).
3. Birkaç dakika sonra site `https://semalicizgidunyasi.github.io/` adresinde açılır.
4. QR paneli: `https://semalicizgidunyasi.github.io/qr-panel-k7m3x9.html`
   Ana sayfa QR'larına **kaynak etiketi** verin (kartvizit, video-sonu…); istatistikte ayrı görünür.

## Logo ve banner
Dosyaları tam bu adlarla klasöre koymanız yeterli. Eklenmezse sayfa baş harfleri ve desenli bir banner gösterir.
Banner'ın orta-alt kısmı logonun arkasında kalır; önemli yazıları oraya koymayın.
Farklı dosya adı/uzantı kullanırsanız `links.js` içindeki `avatar` ve `banner` satırlarını güncelleyin.

## Yazıları ve renkleri değiştirme (GitHub üzerinden)
1. GitHub'da deponuzu açın → `links.js` dosyasına tıklayın → sağ üstteki **kalem** ikonuna basın.
2. İsim (`name`), açıklama (`bio`), renkler (`design`) ve bağlantılar (`links`) bu dosyada.
   Sadece tırnak `" "` içindeki yazıları değiştirin; virgül ve parantezlere dokunmayın.
3. **Commit changes** butonuna basın. 1-2 dakika içinde site güncellenir.

Görsel değiştirmek için: depoda **Add file → Upload files** ile aynı adlı yeni dosyayı yükleyin
(`logo.png`, `banner.jpg`, `arkaplan.jpg`); eskisinin yerine geçer.
Tarayıcı eski görseli gösterirse sayfayı yenileyin.

## Sık yapacağınız güncellemeler (hepsi `links.js` içinde)
- **Yeni bölüm çıktı:** `latestVideo` → `url` satırına videonun YouTube bağlantısını yapıştırın. Kapak otomatik gelir.
- **Duyuru:** `announcement` → `tr` ve `en` yazılarını değiştirin. Kapatmak için ikisini de `""` yapın.
- **E-posta butonu:** `contact` → `email` satırına adresinizi yazın.
- **Konfeti / ses:** `confetti` ve `sound` satırlarını `true` / `false` yapın.

## İstatistik (GoatCounter — ücretsiz, çerezsiz)
1. **goatcounter.com** → **Sign up**. "Code" kısmına `semalicizgidunyasi` yazın (alınmışsa başka bir ad).
2. `links.js` → `stats: { goatcounter: "semalicizgidunyasi" }` yapın.
3. Panel: `https://semalicizgidunyasi.goatcounter.com`

Panelde görecekleriniz:
| Görünen ad | Anlamı |
|---|---|
| `/` | Sayfa ziyaretleri (ülke, cihaz, tarayıcı, ekran boyutu dahil) |
| Referrers → `QR: kartvizit` | Hangi QR'dan kaç kişi geldi |
| `qr-okutma/…` | QR okutma sayısı, etiket etiket |
| `tik/TikTok`, `tik/Instagram`, `tik/YouTube` | Hangi butona kaç kez basıldı |
| `tik/son-video`, `tik/e-posta` | Video kartı ve e-posta tıklamaları |
| `paylas` | Paylaş butonu kullanımı |
| `dil/tr`, `dil/en` | Ziyaretçilerin dili |

GoatCounter kişisel veri ve çerez kullanmaz; çocuklara yönelik bir sayfa için uygundur.

## Gizli adres hakkında
Panel sitede hiçbir yerden bağlantı almaz ve arama motorlarına kapalıdır (`noindex`).
Ancak ücretsiz GitHub Pages için depo herkese açık olduğundan, depoyu inceleyen biri
dosya adını görebilir. Panel yalnızca QR üretir, bir şeyi değiştiremez; yani biri bulsa bile
sitenize zarar veremez. Dosya adını kendinize özel bir şeyle değiştirebilirsiniz.
