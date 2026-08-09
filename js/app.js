const translations = {
  en: {
    skip: "Skip to content",
    menu: "Open menu",
    navCase: "Case study",
    navArchitecture: "Architecture",
    navEngineering: "Engineering",
    navAbout: "About",
    eyebrow: "Independent full-stack engineering",
    heroTitle: "Commerce infrastructure,<br><span>built beyond the storefront.</span>",
    heroLead: "DevGearStore is a production-oriented e-commerce platform engineered for Panama—combining commerce, payments, AI assistance, operations and automation in one coherent system.",
    explore: "Explore the case study",
    githubProfile: "GitHub profile",
    privateNote: "Production source remains private. This public case study contains sanitized, non-sensitive material.",
    systemResult: "System boundaries verified",
    metricFiles: "versioned files",
    metricTests: "backend test suites",
    metricServices: "service modules",
    metricWorkflows: "automation workflows",
    metricSource: "Verified repository snapshot · August 2026",
    caseTitle: "One product. Multiple operational systems.",
    caseLead: "The engineering challenge was not simply to render a catalog. It was to connect the complete customer and operations lifecycle without turning the codebase into a collection of tightly coupled features.",
    commerceTitle: "Storefront to order lifecycle",
    commerceText: "Responsive catalog, product detail experience, cart, checkout, account management and administrative operations connected through a consistent API layer.",
    paymentsTitle: "Regional payment design",
    paymentsText: "Gateway orchestration, webhook verification, idempotent order commands and support for Panama-focused payment methods.",
    aiTitle: "Retrieval-aware assistance",
    aiText: "Semantic product retrieval, response caching, provider fallbacks and conversation analytics designed around useful commerce outcomes.",
    opsTitle: "Automation that closes the loop",
    opsText: "Order notifications, invoicing, CRM lead progression and messaging workflows turn storefront events into trackable operational actions.",
    architectureTitle: "Clear boundaries, observable flows.",
    architectureLead: "The platform separates presentation, domain APIs, data, intelligence and external integrations. Each boundary owns a focused responsibility and can fail without collapsing the entire customer journey.",
    boundaryTitle: "Explicit boundaries",
    boundaryText: "Routes coordinate; services own business behavior; adapters isolate external providers.",
    failureTitle: "Designed for failure",
    failureText: "Fallbacks, idempotency and verification protect the user journey when dependencies misbehave.",
    securityTitle: "Security by layer",
    securityText: "Input validation, access controls, token rotation and rate limits reinforce one another.",
    engineeringTitle: "Patterns that keep complexity manageable.",
    engineeringLead: "These intentionally sanitized examples communicate the engineering approach without reproducing production implementation.",
    codeDisclaimer: "Representative patterns authored for this case study—not copied from the private production repository.",
    routesTitle: "Route modules",
    routesText: "Focused entry points for auth, products, orders, payments, chat and administration.",
    middlewareTitle: "Middleware modules",
    middlewareText: "Cross-cutting validation, authorization, caching, request identity and rate controls.",
    testsTitle: "Node test suites",
    testsText: "Coverage focused on commands, policies, sessions, payments and integration contracts.",
    stackTitle: "Technologies selected around the problem.",
    stackLead: "A pragmatic stack that balances delivery speed, operational clarity and room to evolve.",
    aboutTitle: "Built end-to-end by Giovanny Borace.",
    aboutText: "I approach software as a system: user experience, backend reliability, data boundaries, security and operations all shape the final product. DevGearStore is my first large-scale project and the clearest expression of that mindset.",
    aboutGoal: "I am open to opportunities where ownership, product thinking and hands-on full-stack engineering matter.",
    viewWork: "View my GitHub",
    available: "Open to conversations",
    role: "Full-stack developer · Product-minded builder",
    locationLabel: "Location",
    focusLabel: "Focus",
    focusValue: "Web platforms · AI · Automation",
    footerText: "A public engineering case study. Production source and operational details remain private.",
    copied: "Code copied",
    copy: "Copy"
  },
  es: {
    skip: "Saltar al contenido",
    menu: "Abrir menú",
    navCase: "Caso de estudio",
    navArchitecture: "Arquitectura",
    navEngineering: "Ingeniería",
    navAbout: "Sobre mí",
    eyebrow: "Ingeniería full-stack independiente",
    heroTitle: "Infraestructura de comercio,<br><span>más allá de la tienda.</span>",
    heroLead: "DevGearStore es una plataforma de comercio electrónico orientada a producción y diseñada para Panamá, que integra comercio, pagos, asistencia con IA, operaciones y automatización en un sistema coherente.",
    explore: "Explorar el caso de estudio",
    githubProfile: "Perfil de GitHub",
    privateNote: "El código de producción permanece privado. Este caso público contiene únicamente material sanitizado y no sensible.",
    systemResult: "Límites del sistema verificados",
    metricFiles: "archivos versionados",
    metricTests: "suites de pruebas backend",
    metricServices: "módulos de servicio",
    metricWorkflows: "flujos automatizados",
    metricSource: "Snapshot verificado del repositorio · Agosto de 2026",
    caseTitle: "Un producto. Múltiples sistemas operativos.",
    caseLead: "El reto de ingeniería no era simplemente mostrar un catálogo. Era conectar el ciclo completo del cliente y las operaciones sin convertir el código en una colección de funciones fuertemente acopladas.",
    commerceTitle: "De la vitrina al ciclo del pedido",
    commerceText: "Catálogo responsivo, detalle de producto, carrito, checkout, gestión de cuenta y operaciones administrativas conectados mediante una capa de API consistente.",
    paymentsTitle: "Pagos diseñados para la región",
    paymentsText: "Orquestación de pasarelas, verificación de webhooks, comandos idempotentes y soporte para métodos de pago enfocados en Panamá.",
    aiTitle: "Asistencia consciente del contexto",
    aiText: "Recuperación semántica de productos, caché de respuestas, proveedores alternos y analítica conversacional orientada a resultados comerciales útiles.",
    opsTitle: "Automatización que cierra el ciclo",
    opsText: "Notificaciones de pedidos, facturación, avance de leads en CRM y flujos de mensajería convierten eventos de la tienda en acciones operativas trazables.",
    architectureTitle: "Límites claros, flujos observables.",
    architectureLead: "La plataforma separa presentación, APIs de dominio, datos, inteligencia e integraciones externas. Cada límite tiene una responsabilidad concreta y puede fallar sin derribar todo el recorrido del cliente.",
    boundaryTitle: "Límites explícitos",
    boundaryText: "Las rutas coordinan; los servicios contienen el comportamiento; los adaptadores aíslan proveedores externos.",
    failureTitle: "Diseñado para fallar bien",
    failureText: "Fallbacks, idempotencia y verificación protegen la experiencia cuando una dependencia se comporta mal.",
    securityTitle: "Seguridad por capas",
    securityText: "Validación, controles de acceso, rotación de tokens y límites de tasa se refuerzan mutuamente.",
    engineeringTitle: "Patrones que mantienen la complejidad bajo control.",
    engineeringLead: "Estos ejemplos intencionalmente sanitizados comunican el enfoque técnico sin reproducir la implementación de producción.",
    codeDisclaimer: "Patrones representativos creados para este caso de estudio; no fueron copiados del repositorio privado de producción.",
    routesTitle: "Módulos de rutas",
    routesText: "Puntos de entrada enfocados en autenticación, productos, pedidos, pagos, chat y administración.",
    middlewareTitle: "Módulos middleware",
    middlewareText: "Validación, autorización, caché, identidad de solicitudes y controles de tasa transversales.",
    testsTitle: "Suites de pruebas Node",
    testsText: "Cobertura enfocada en comandos, políticas, sesiones, pagos y contratos de integración.",
    stackTitle: "Tecnologías elegidas alrededor del problema.",
    stackLead: "Un stack pragmático que equilibra velocidad de entrega, claridad operativa y espacio para evolucionar.",
    aboutTitle: "Construido de extremo a extremo por Giovanny Borace.",
    aboutText: "Entiendo el software como un sistema: experiencia de usuario, confiabilidad del backend, límites de datos, seguridad y operaciones dan forma al producto final. DevGearStore es mi primer proyecto de gran escala y la expresión más clara de esa mentalidad.",
    aboutGoal: "Estoy abierto a oportunidades donde importen la responsabilidad, el pensamiento de producto y la ingeniería full-stack práctica.",
    viewWork: "Ver mi GitHub",
    available: "Disponible para conversar",
    role: "Desarrollador full-stack · Constructor con visión de producto",
    locationLabel: "Ubicación",
    focusLabel: "Enfoque",
    focusValue: "Plataformas web · IA · Automatización",
    footerText: "Un caso de ingeniería público. El código de producción y los detalles operativos permanecen privados.",
    copied: "Código copiado",
    copy: "Copiar"
  }
};

const root = document.documentElement;
const languageToggle = document.querySelector("[data-language-toggle]");
const languageLabel = document.querySelector("[data-language-label]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const header = document.querySelector("[data-header]");
const toast = document.querySelector("[data-toast]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getInitialLanguage = () => {
  const stored = localStorage.getItem("devgear-showcase-language");
  if (stored === "en" || stored === "es") return stored;
  return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
};

let currentLanguage = getInitialLanguage();

const applyLanguage = (language) => {
  currentLanguage = language;
  root.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const value = translations[language][key];
    if (value) element.innerHTML = value;
  });

  languageLabel.textContent = language === "en" ? "ES" : "EN";
  languageToggle.setAttribute(
    "aria-label",
    language === "en" ? "Cambiar idioma a español" : "Switch language to English"
  );
  document.querySelectorAll("[data-copy-label]").forEach((label) => {
    label.textContent = translations[language].copy;
  });
  localStorage.setItem("devgear-showcase-language", language);
};

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "en" ? "es" : "en");
});

const closeMenu = () => {
  menu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
};

menuToggle.addEventListener("click", () => {
  const willOpen = !menu.classList.contains("is-open");
  menu.classList.toggle("is-open", willOpen);
  menuToggle.setAttribute("aria-expanded", String(willOpen));
  document.body.classList.toggle("menu-open", willOpen);
});

menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

let lastScrollY = window.scrollY;
window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  const shouldHide = currentScrollY > lastScrollY && currentScrollY > 180 && !menu.classList.contains("is-open");
  header.classList.toggle("is-hidden", shouldHide);
  lastScrollY = currentScrollY;
}, { passive: true });

const sections = [...document.querySelectorAll("main section[id]")];
const navigationLinks = [...menu.querySelectorAll("a[href^='#']")];

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navigationLinks.forEach((link) => {
      const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
      if (isCurrent) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

const revealElements = document.querySelectorAll(".reveal");
if (prefersReducedMotion) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -42px" });

  revealElements.forEach((element) => revealObserver.observe(element));
}

const tabs = [...document.querySelectorAll("[data-code-tab]")];
const panels = [...document.querySelectorAll("[data-code-panel]")];

const activateTab = (selectedTab) => {
  tabs.forEach((tab) => {
    const selected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.codePanel !== selectedTab.dataset.codeTab;
  });
};

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    activateTab(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
});

let toastTimer;
const announce = (message) => {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 1800);
};

document.querySelectorAll("[data-copy-code]").forEach((button) => {
  button.addEventListener("click", async () => {
    const code = button.closest(".code-panel").querySelector("code").innerText;
    try {
      await navigator.clipboard.writeText(code);
      announce(translations[currentLanguage].copied);
    } catch {
      announce(currentLanguage === "es" ? "No se pudo copiar" : "Unable to copy");
    }
  });
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();
applyLanguage(currentLanguage);
