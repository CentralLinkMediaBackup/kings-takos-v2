import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { X } from "lucide-react";
import griddle from "@/assets/live-griddle.png";
import salsas from "@/assets/salsas-bar.png";
import toppings from "@/assets/toppings-trio.png";
import aguas from "@/assets/aguas-frescas.png";
import event1 from "@/assets/event1.jpg";
import event2 from "@/assets/event2.jpg";
import event3 from "@/assets/event3.jpg";
import event4 from "@/assets/event4.jpg";
import event5 from "@/assets/event5.jpg";
import event6 from "@/assets/event6.jpg";
import event7 from "@/assets/event7.jpg";
import event8 from "@/assets/event8.jpg";
import event9 from "@/assets/event9.jpg";
import event10 from "@/assets/event10.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Real Events from King's Takos" },
      { name: "description", content: "Photos from real King's Takos catered events in Dallas and across Texas. No stock photos." },
      { property: "og:title", content: "Gallery — King's Takos" },
      { property: "og:description", content: "Real photos from real events." },
    ],
  }),
  component: GalleryPage,
});

const photos = [
  { src: event1,  en: "Live setup — birthday party",             es: "Montaje en vivo — cumpleaños" },
  { src: event2,  en: "Al pastor on the trompo",                 es: "Al pastor en el trompo" },
  { src: event3,  en: "Fresh toppings bar",                      es: "Barra de toppings frescos" },
  { src: event4,  en: "Grilled onions & chili peppers",          es: "Cebolla asada y chiles toreados" },
  { src: event5,  en: "Aguas frescas — squeezed that morning",   es: "Aguas frescas — exprimidas esa mañana" },
  { src: event6,  en: "Quesadillas on the comal",                es: "Quesadillas en el comal" },
  { src: event7,  en: "Corporate lunch in action",               es: "Comida corporativa en acción" },
  { src: event8,  en: "Wedding reception setup",                 es: "Montaje para recepción de boda" },
  { src: event9,  en: "Green & red salsas bar",                  es: "Barra de salsas verde y roja" },
  { src: event10, en: "Radishes, cucumbers & lime",              es: "Rábanos, pepinos y limón" },
  { src: griddle, en: "Live taco griddle in action",             es: "Comal en vivo" },
  { src: salsas,  en: "Fresh salsa & condiment spread",          es: "Salsas y condimentos frescos" },
  { src: toppings, en: "Cilantro, radish, potato",               es: "Cilantro, rábano, papa" },
  { src: aguas,   en: "Aguas frescas display",                   es: "Presentación de aguas frescas" },
];

function GalleryPage() {
  const { tr, lang } = useLang();
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div className="bg-cream">
      <section className="py-20 border-b border-border text-center">
        <p className="text-primary font-bold tracking-[0.3em] text-sm">{lang === "en" ? "REAL EVENTS" : "EVENTOS REALES"}</p>
        <h1 className="font-display text-5xl md:text-7xl mt-2">{tr("gallery_title")}</h1>
        <p className="mt-4 text-muted-foreground">{tr("gallery_sub")}</p>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((p, i) => (
            <figure
              key={i}
              className={`relative overflow-hidden rounded-2xl group cursor-zoom-in ${i % 7 === 0 ? "md:col-span-2 aspect-video" : "aspect-[3/4]"}`}
              onClick={() => setLightbox(i)}
            >
              <img
                src={p.src}
                alt={lang === "en" ? p.en : p.es}
                className="absolute inset-0 h-full w-full object-cover hover-zoom"
              />
              <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal/90 to-transparent p-4 text-cream text-sm font-medium opacity-0 group-hover:opacity-100 transition">
                {lang === "en" ? p.en : p.es}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="py-16 bg-secondary text-center">
        <p className="font-display text-3xl md:text-4xl">
          {lang === "en" ? "Your event could be next." : "Tu evento podría ser el siguiente."}
        </p>
        <Link to="/book" className="mt-6 inline-flex rounded-full bg-primary text-primary-foreground px-8 py-4 font-bold text-lg shadow-warm hover:brightness-110 transition">
          {tr("cta_book")} →
        </Link>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-5 right-5 text-cream hover:text-gold transition"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>
          <img
            src={photos[lightbox].src}
            alt={lang === "en" ? photos[lightbox].en : photos[lightbox].es}
            className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-warm"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 text-cream/80 text-sm">
            {lang === "en" ? photos[lightbox].en : photos[lightbox].es}
          </p>
        </div>
      )}
    </div>
  );
}
