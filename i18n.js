// Lightweight i18n for ES/EN
(function () {
  const DICT = {
    en: {
      "site.title": "ProWebs | Digital Solutions",

      "nav.logoTitle": "ProWebs Home",
      "nav.logoAlt": "ProWebs Logo",
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.portfolio": "Portfolio",
      "nav.contact": "Contact",

      "hero.title": "ProWebs",
      "hero.subtitle": "Graphic Design, Web & Branding",
      "hero.cta": "Get in Touch",

      "services.title": "My Services",
      "services.web.title": "Web Design",
      "services.web.desc": "Custom, responsive websites that look great on any device and help your business stand out online.",
      "services.flyers.title": "Flyers",
      "services.flyers.desc": "Eye-catching flyers designed to promote your business, event, or special offer effectively.",
      "services.cards.title": "Visit Cards",
      "services.cards.desc": "Professional business cards that make a lasting impression and help you network effectively.",
      "services.qr.title": "QR Codes",
      "services.qr.desc": "Custom QR codes that link to your website, contact info, or special promotions for easy sharing.",

      "portfolio.title": "My Work",
      "portfolio.item1.alt": "Web design project preview",
      "portfolio.item1.title": "Web Design Project",
      "portfolio.item1.desc": "Modern and responsive website design for small businesses.",
      "portfolio.item2.alt": "Business flyers preview",
      "portfolio.item2.title": "Business Flyers",
      "portfolio.item2.desc": "Series of promotional flyers for local businesses to attract new customers.",
      "portfolio.item3.alt": "Business card design preview",
      "portfolio.item3.title": "Visit Cards",
      "portfolio.item3.desc": "Minimalist business card design for a professional consultant.",
      "portfolio.view": "Send Message",

      "contact.title": "Get In Touch",
      "contact.info": "Contact Information",
      "contact.phone.label": "Phone",
      "contact.phone.value": "+34 642 789 386",
      "contact.email.label": "Email",
      "contact.email.value": "dalzi0389@gmail.com",
      "contact.location.label": "Location",
      "contact.location.value": "Torremolinos, Spain",

      "form.name": "Your Name",
      "form.email": "Your Email",
      "form.subject": "Subject",
      "form.message": "Your Message",
      "form.send": "Send Message",

      "footer.iconName": "Portfolio",
      "footer.iconBy": "icon by"
      // NOTE: footer.copy intentionally not translated to preserve the inline year <script>
    },

    es: {
      "site.title": "ProWebs | Soluciones Digitales",

      "nav.logoTitle": "Inicio ProWebs",
      "nav.logoAlt": "Logo de ProWebs",
      "nav.home": "Inicio",
      "nav.services": "Servicios",
      "nav.portfolio": "Portafolio",
      "nav.contact": "Contacto",

      "hero.title": "ProWebs",
      "hero.subtitle": "Diseño Gráfico, Web y Branding",
      "hero.cta": "Contáctame",

      "services.title": "Mis Servicios",
      "services.web.title": "Diseño Web",
      "services.web.desc": "Sitios web a medida y responsive que se ven increíbles en cualquier dispositivo y hacen que tu negocio destaque online.",
      "services.flyers.title": "Flyers",
      "services.flyers.desc": "Flyers llamativos para promocionar tu negocio, evento u oferta especial de forma efectiva.",
      "services.cards.title": "Tarjetas de Visita",
      "services.cards.desc": "Tarjetas profesionales que causan una gran impresión y te ayudan a crear networking.",
      "services.qr.title": "Códigos QR",
      "services.qr.desc": "Códigos QR personalizados que enlazan a tu web, contacto o promociones para compartir fácilmente.",

      "portfolio.title": "Mi Trabajo",
      "portfolio.item1.alt": "Vista previa de proyecto de diseño web",
      "portfolio.item1.title": "Proyecto de Diseño Web",
      "portfolio.item1.desc": "Diseño web moderno y responsive para pequeñas empresas.",
      "portfolio.item2.alt": "Vista previa de flyers empresariales",
      "portfolio.item2.title": "Flyers Empresariales",
      "portfolio.item2.desc": "Serie de flyers promocionales para negocios locales para atraer nuevos clientes.",
      "portfolio.item3.alt": "Vista previa de diseño de tarjeta",
      "portfolio.item3.title": "Tarjetas de Visita",
      "portfolio.item3.desc": "Diseño de tarjeta minimalista para un consultor profesional.",
      "portfolio.view": "Enviar Mensaje",

      "contact.title": "Ponte en Contacto",
      "contact.info": "Información de Contacto",
      "contact.phone.label": "Teléfono",
      "contact.phone.value": "+34 642 789 386",
      "contact.email.label": "Correo",
      "contact.email.value": "dalzi0389@gmail.com",
      "contact.location.label": "Ubicación",
      "contact.location.value": "Torremolinos, España",

      "form.name": "Tu Nombre",
      "form.email": "Tu Correo",
      "form.subject": "Asunto",
      "form.message": "Tu Mensaje",
      "form.send": "Enviar Mensaje",

      "footer.iconName": "Portafolio",
      "footer.iconBy": "icono de"
      // footer.copy omitted on purpose
    }
  };

  const ATTRS = ["placeholder", "title", "alt", "aria-label"];

  function translatePage(lang) {
    const dict = DICT[lang] || DICT.en;

    // Elements with inner text
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (!key || key === "footer.copy") return; // keep year script intact
      if (dict[key] != null) el.textContent = dict[key];
    });

    // Attribute-based translations (placeholder, title, alt, aria-label)
    ATTRS.forEach((attr) => {
      document.querySelectorAll(`[data-i18n-attr-${attr}]`).forEach((el) => {
        const key = el.getAttribute(`data-i18n-attr-${attr}`);
        if (key && dict[key] != null) el.setAttribute(attr, dict[key]);
      });
    });

    // <title> support (some browsers use document.title)
    const titleEl = document.querySelector("title[data-i18n='site.title']");
    if (titleEl && dict["site.title"]) {
      titleEl.textContent = dict["site.title"];
      document.title = dict["site.title"];
    }
  }

  function updateSwitchUI(lang) {
    document.querySelectorAll(".lang-switch [data-lang]").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("active", active);
    });
    document.documentElement.setAttribute("lang", lang);
  }

  function setLang(lang) {
    const chosen = DICT[lang] ? lang : "en";
    localStorage.setItem("lang", chosen);
    translatePage(chosen);
    updateSwitchUI(chosen);
  }

  function init() {
    const stored = localStorage.getItem("lang");
    const initial = stored || (navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en";
    setLang(initial);

    // Wire up all toggles
    document.querySelectorAll(".lang-switch [data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
