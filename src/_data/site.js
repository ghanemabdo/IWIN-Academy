export default {
  url: "https://iwin-academy.pages.dev", // update when a custom domain is attached
  languages: [
    { lang: "en", dir: "ltr", name: "English" },
    { lang: "fr", dir: "ltr", name: "Français" },
    { lang: "ar", dir: "rtl", name: "العربية" },
  ],
  contact: {
    phone: "+1 (000) 000-0000",
    email: "info@iwin-academy.com",
  },
  social: [
    { name: "Facebook", url: "https://facebook.com/", icon: "facebook" },
    { name: "Instagram", url: "https://instagram.com/", icon: "instagram" },
    { name: "YouTube", url: "https://youtube.com/", icon: "youtube" },
    { name: "WhatsApp", url: "https://wa.me/10000000000", icon: "whatsapp" },
  ],
  // Home page promo video: path under src/img (e.g. "/img/promo.mp4") or "" to show the placeholder.
  promoVideo: "",
  // Cloudflare Turnstile site key (public). This is Cloudflare's always-pass TEST key — replace for production.
  turnstileSiteKey: "1x00000000000000000000AA",
};
