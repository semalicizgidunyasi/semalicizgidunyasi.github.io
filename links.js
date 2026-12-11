// =====================================================
//  SİTENİN TÜM AYARLARI BURADA
//  Sadece tırnak " " içindeki yazıları değiştirin;
//  virgül, parantez ve süslü parantezlere dokunmayın.
//  { tr: "...", en: "..." } olan yerler iki dilli yazılardır.
// =====================================================
window.SITE = {
  // Sayfada görünen isim (istemezseniz "" yapın; logoda zaten yazıyor)
  name: "SEMALİ ÇİZGİ DÜNYASI",

  // İsmin altındaki kısa açıklama (istemezseniz tr ve en'i "" yapın)
  bio: {
    tr: "Çizgilerle dolu bir dünyaya hoş geldin ✏️",
    en: "Welcome to a world full of drawings ✏️"
  },

  // LOGO: "logo.png" (kare). Dosya yoksa baş harfler görünür.
  avatar: "logo.png",

  // BANNER: "banner.jpg" (yatay, 1500×500 px, 3:1).
  banner: "banner.jpg",

  // ---------- DUYURU BANDI (en üstte kayan yazı) ----------
  // Göstermek istemezseniz iki yazıyı da "" yapın.
  announcement: {
    tr: "🎬 Her hafta yeni bölüm!  ⭐  Kanala abone olmayı unutma!",
    en: "🎬 New episode every week!  ⭐  Don't forget to subscribe!"
  },

  // ---------- SON VİDEO KARTI ----------
  // Yeni bölüm çıkınca sadece "url" satırını değiştirin; kapak resmi YouTube'dan otomatik gelir.
  // Göstermek istemezseniz url'yi "" yapın.
  latestVideo: {
    url: "",
    title: { tr: "Yeni bölüm yayında!", en: "New episode is out!" },
    // İsterseniz kendi kapak görselinizi koyun (ör. "kapak.jpg"); boşsa YouTube kapağı kullanılır.
    thumbnail: ""
  },

  // ---------- SOSYAL MEDYA BUTONLARI ----------
  // icon seçenekleri (her biri kendi marka rengiyle gelir):
  // instagram, youtube, tiktok, x, whatsapp, facebook, pinterest, spotify,
  // telegram, discord, twitch, github, linkedin, mail, web, link
  links: [
    { title: "TikTok",    url: "https://www.tiktok.com/@semalicizgidunyasi",  icon: "tiktok" },
    { title: "Instagram", url: "https://www.instagram.com/semalicizgidunyasi", icon: "instagram" },
    { title: "YouTube",   url: "https://youtube.com/@semalicizgidunyasi",      icon: "youtube" }
  ],

  // ---------- İŞ BİRLİĞİ E-POSTA BUTONU ----------
  // E-posta adresinizi yazın; boş bırakırsanız buton görünmez.
  contact: {
    email: "",
    label: { tr: "İş birliği için e-posta", en: "Business inquiries" },
    subject: { tr: "İş birliği", en: "Collaboration" }
  },

  // ---------- EĞLENCE ----------
  confetti: true,   // butona basınca yıldız-konfeti patlaması
  sound: true,      // tıklama sesi (ziyaretçi sağ üstten kapatabilir)

  // ---------- İSTATİSTİK (GoatCounter) ----------
  // goatcounter.com'da açtığınız hesabın kodunu yazın (ör. "semalicizgidunyasi").
  // Boş bırakırsanız hiçbir sayım yapılmaz.
  stats: { goatcounter: "" },

  // ---------- GÖRÜNÜM / ARKA PLAN ----------
  design: {
    // ARKA PLAN GÖRSELİ: "arkaplan.jpg" (dikey, 1080×1920 px önerilir).
    background: "arkaplan.jpg",
    // Arka plan görselini koyulaştırma: 0 = hiç, 0.2 = hafif, 0.4 = belirgin
    darken: 0.15,
    // Görsel yokken kullanılan 3 geçiş rengi
    colors: ["#0b5ed7", "#0ea5c6", "#2dd4bf"],
    // Arka plandaki yüzen baloncuklar (true = açık, false = kapalı)
    bubbles: true,
    // İsim ve açıklama yazı renkleri
    nameColor: "#ffffff",
    bioColor: "#e0f7ff"
  },

  // Sitenin yayındaki adresi (paylaş butonu ve QR paneli bunu kullanır)
  url: "https://semalicizgidunyasi.github.io/"
};
