// js/lang.js
let currentLang = localStorage.getItem("lang") || "en";

function loadLanguage(lang) {
  fetch(`lang/${lang}.json`)
    .then(r => r.json())
    .then(data => {
      // ترجمة النصوص
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (data[key]) el.textContent = data[key];
      });

      // الاتجاه العام
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      localStorage.setItem("lang", lang);

      // ===== تنسيق النص والمحاذاة حسب اللغة =====
      if (lang === "ar") {
        document.body.style.fontFamily = "'Cairo', 'Readex Pro', sans-serif";
        document.body.style.textAlign = "right";
      } else {
        document.body.style.fontFamily = "'Roboto', 'Roboto Condensed', sans-serif";
        document.body.style.textAlign = "left";
      }

      // ===== معالجة العناصر التي تحتاج عكس المحاذاة =====
      document.querySelectorAll("h1, h2, h3, h4, h5, h6, p, a, li, span").forEach(el => {
        el.style.textAlign = lang === "ar" ? "right" : "left";
      });

      // ===== إعادة تهيئة التأثيرات =====
      if (typeof AOS !== "undefined") {
        setTimeout(() => AOS.refresh(), 200);
      }

      // ===== إعادة تهيئة السلايدر =====
      if (typeof $ !== "undefined" && $("#project-slide").length) {
        $("#project-slide").trigger("destroy.owl.carousel");
        $("#project-slide").owlCarousel({
          rtl: lang === "ar",
          loop: true,
          margin: 30,
          nav: true,
          dots: true,
          responsive: {
            0: { items: 1 },
            768: { items: 2 },
            1200: { items: 3 }
          }
        });
      }
    })
    .catch(e => console.error("Language load error:", e));
}

document.addEventListener("DOMContentLoaded", () => {
  loadLanguage(currentLang);
});
