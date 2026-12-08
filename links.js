// =====================================================
//  BAĞLANTILARINIZI BURADAN DÜZENLEYİN
//  Sadece bu dosyayı değiştirmeniz yeterli.
// =====================================================
window.SITE = {
  // Sayfada görünen isim (istediğiniz gibi değiştirin)
  name: "SEMALİ ÇİZGİ DÜNYASI",

  // İsmin altındaki kısa açıklama (istemezseniz "" yapın)
  bio: "Çizgilerle dolu bir dünyaya hoş geldin ✏️",

  // LOGO: klasöre "logo.png" adıyla koyun (kare, en az 500×500 px önerilir).
  // Dosya yoksa baş harfler görünür.
  avatar: "logo.png",

  // BANNER: klasöre "banner.jpg" adıyla koyun (yatay, 1500×500 px önerilir, 3:1).
  // Dosya yoksa renkli desenli bir banner görünür.
  banner: "banner.jpg",

  // ---------- GÖRÜNÜM / ARKA PLAN ----------
  design: {
    // ARKA PLAN GÖRSELİ: klasöre "arkaplan.jpg" adıyla koyun (dikey, 1080×1920 px önerilir).
    // Dosya yoksa aşağıdaki renklerle hareketli geçiş görünür.
    background: "arkaplan.jpg",

    // Arka plan görselini koyulaştırma (yazılar daha rahat okunsun diye):
    // 0 = hiç, 0.2 = hafif, 0.4 = belirgin
    darken: 0.15,

    // Görsel yokken kullanılan 3 geçiş rengi (renk kodu: htmlcolorcodes.com)
    colors: ["#0b5ed7", "#0ea5c6", "#2dd4bf"],

    // Arka plandaki yüzen baloncuklar (true = açık, false = kapalı)
    bubbles: true,

    // İsim ve açıklama yazı renkleri
    nameColor: "#ffffff",
    bioColor: "#e0f7ff"
  },

  // Sitenin yayındaki adresi (QR panelinde varsayılan olarak kullanılır)
  url: "https://semalicizgidunyasi.github.io/",

  // Bağlantılar — icon seçenekleri (her biri kendi marka rengiyle gelir):
  // instagram, youtube, tiktok, x, whatsapp, facebook, pinterest, spotify,
  // telegram, discord, twitch, github, linkedin, mail, web, link
  links: [
    { title: "TikTok",    url: "https://www.tiktok.com/@semalicizgidunyasi", icon: "tiktok" },
    { title: "Instagram", url: "https://www.instagram.com/semalicizgidunyasi", icon: "instagram" },
    { title: "YouTube",   url: "https://youtube.com/@semalicizgidunyasi",     icon: "youtube" }
  ]
};
