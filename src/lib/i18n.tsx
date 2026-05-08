import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "es";

type Dict = Record<string, { en: string; es: string }>;

export const t: Dict = {
  nav_home: { en: "Home", es: "Inicio" },
  nav_packages: { en: "Packages", es: "Paquetes" },
  nav_gallery: { en: "Gallery", es: "Galería" },
  nav_about: { en: "About", es: "Nosotros" },
  nav_contact: { en: "Contact", es: "Contacto" },
  nav_book: { en: "Book Event", es: "Reservar" },

  tagline: {
    en: "Fresh Tacos Live|at Your Event",
    es: "Tacos Frescos en Vivo|en Tu Evento",
  },
  sub_tagline: {
    en: "Family-owned taco catering. Everything cut, grilled and served on-site — never premade.",
    es: "Catering familiar de tacos. Todo cortado, asado y servido en el lugar — nunca prefabricado.",
  },
  cta_book: { en: "Book Now", es: "Reserva Ahora" },
  cta_packages: { en: "View Packages", es: "Ver Paquetes" },
  cta_call: { en: "Call Us", es: "Llámanos" },
  cta_whatsapp: { en: "WhatsApp", es: "WhatsApp" },

  badge_satisfaction: { en: "100% Satisfaction", es: "100% Satisfacción" },
  badge_fresh: { en: "Made Fresh On-Site", es: "Hecho Fresco al Momento" },
  badge_premium: { en: "Premium Markets Only", es: "Solo Mercados Premium" },
  badge_bilingual: { en: "Bilingual Service", es: "Servicio Bilingüe" },

  ticker: {
    en: "AL PASTOR · BISTEC · POLLO · QUESADILLAS · AGUAS FRESCAS · LIVE GRIDDLE · ",
    es: "AL PASTOR · BISTEC · POLLO · QUESADILLAS · AGUAS FRESCAS · COMAL EN VIVO · ",
  },

  packages_title: { en: "Catering Packages", es: "Paquetes de Catering" },
  packages_sub: {
    en: "Three sizes. Zero shortcuts. Distance fees apply outside the Dallas area.",
    es: "Tres tamaños. Sin atajos. Aplican cargos por distancia fuera de Dallas.",
  },
  per_people: { en: "people", es: "personas" },
  hours_service: { en: "2 hours of live service", es: "2 horas de servicio en vivo" },
  reveal_includes: { en: "Hover to see what's included", es: "Pasa el cursor para ver lo incluido" },

  gallery_title: { en: "From Real Events", es: "De Eventos Reales" },
  gallery_sub: {
    en: "These are our customers — not stock photos.",
    es: "Estos son nuestros clientes — no fotos de archivo.",
  },

  about_title: { en: "A Family at the Griddle", es: "Una Familia en el Comal" },
  about_p1: {
    en: "King's Takos was built by a Dallas family who refused to compromise. Every herb is chopped the morning of your event. Every agua fresca is squeezed before the sun is fully up. We source our meat and produce exclusively from premium specialty markets — never the corner store, never frozen.",
    es: "King's Takos nació de una familia de Dallas que no acepta atajos. Cada hierba se pica la mañana de tu evento. Cada agua fresca se exprime antes del amanecer. Compramos nuestra carne y verdura exclusivamente en mercados especializados premium — nunca en la tienda de la esquina, nunca congelado.",
  },
  about_p2: {
    en: "We show up early, set up clean, and stay until the last taco is served. We bring the griddle, the comal, the laughter — and a 100% customer satisfaction record built one event at a time.",
    es: "Llegamos temprano, montamos limpio y nos quedamos hasta el último taco. Traemos la plancha, el comal, las risas — y un récord del 100% de satisfacción construido un evento a la vez.",
  },
  about_p3: {
    en: "We're bilingual, punctual, and passionate about what we do. Whether it's a birthday party in Plano or a wedding in Fort Worth, you get the same family dedication every time.",
    es: "Somos bilingües, puntuales y apasionados por lo que hacemos. Ya sea un cumpleaños en Plano o una boda en Fort Worth, recibirás la misma dedicación familiar en cada evento.",
  },

  contact_title: { en: "Tell Us About Your Event", es: "Cuéntanos de Tu Evento" },
  contact_sub: {
    en: "Reply within hours. Free quote. Bilingual team.",
    es: "Respuesta en horas. Cotización gratis. Equipo bilingüe.",
  },
  form_name: { en: "Your name", es: "Tu nombre" },
  form_email: { en: "Email", es: "Correo" },
  form_phone: { en: "Phone number", es: "Teléfono" },
  form_date: { en: "Event date", es: "Fecha del evento" },
  form_guests: { en: "Guest count", es: "Número de invitados" },
  form_location: { en: "Event location / city", es: "Ubicación del evento / ciudad" },
  form_package: { en: "Package interest", es: "Paquete de interés" },
  form_event_type: { en: "Event type", es: "Tipo de evento" },
  form_event_birthday: { en: "Birthday Party", es: "Cumpleaños" },
  form_event_corporate: { en: "Corporate / Office Lunch", es: "Corporativo / Almuerzo de Oficina" },
  form_event_wedding: { en: "Wedding / Reception", es: "Boda / Recepción" },
  form_event_quinceanera: { en: "Quinceañera", es: "Quinceañera" },
  form_event_graduation: { en: "Graduation", es: "Graduación" },
  form_event_other: { en: "Other Celebration", es: "Otra Celebración" },
  form_message: { en: "Anything else? Special requests, dietary needs…", es: "¿Algo más? Solicitudes especiales, restricciones alimentarias…" },
  form_submit: { en: "Request Quote", es: "Solicitar Cotización" },
  form_success: { en: "Thanks! We'll text you back within hours.", es: "¡Gracias! Te contactamos en horas." },

  footer_rights: { en: "All rights reserved.", es: "Todos los derechos reservados." },
  distance_note: {
    en: "Serving most of Texas. Distance fees apply outside the Dallas area.",
    es: "Servimos la mayor parte de Texas. Aplican cargos por distancia fuera de Dallas.",
  },

  testimonials_title: { en: "What Our Guests Say", es: "Lo Que Dicen Nuestros Invitados" },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: (k: keyof typeof t) => string };
const LangCtx = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = typeof window !== "undefined" ? (localStorage.getItem("kt_lang") as Lang | null) : null;
    if (stored === "en" || stored === "es") {
      setLangState(stored);
      return;
    }
    if (typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("es")) {
      setLangState("es");
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("kt_lang", l);
  };

  const tr = (k: keyof typeof t) => t[k][lang];

  return <LangCtx.Provider value={{ lang, setLang, tr }}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const ctx = useContext(LangCtx);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
