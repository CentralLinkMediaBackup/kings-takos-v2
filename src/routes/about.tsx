import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import griddle from "@/assets/live-griddle.png";
import heroBg from "@/assets/hero-bg.jpg";
import { Crown, Sparkles, Heart, Award, Phone, MessageCircle } from "lucide-react";
import { PHONE, WHATSAPP, EMAIL } from "@/lib/packages";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — A Family at the Griddle | King's Takos" },
      { name: "description", content: "King's Takos is a Dallas family taco catering business sourcing premium ingredients and serving fresh, on-site." },
      { property: "og:title", content: "About King's Takos" },
      { property: "og:description", content: "A Dallas family. A live griddle. 100% satisfaction." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { tr, lang } = useLang();
  return (
    <div>
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <img src={heroBg} alt="King's Takos live event" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/30" />
        <div className="relative h-full flex items-end pb-16 px-6">
          <div className="mx-auto max-w-7xl w-full text-cream">
            <p className="text-gold tracking-[0.3em] text-sm font-bold">{lang === "en" ? "OUR STORY" : "NUESTRA HISTORIA"}</p>
            <h1 className="font-display text-5xl md:text-7xl mt-2 max-w-3xl">{tr("about_title")}</h1>
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-6 space-y-6 text-lg leading-relaxed">
          <p>{tr("about_p1")}</p>
          <p>{tr("about_p2")}</p>
          <p>{tr("about_p3")}</p>
          <div className="pt-4 flex flex-wrap gap-4">
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-bold shadow-warm hover:brightness-110 transition">
              <Phone className="h-4 w-4" /> 214.622.5023
            </a>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-lime text-charcoal px-6 py-3 font-bold hover:brightness-105 transition">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-4 gap-6">
          {[
            { icon: Crown, n: "100%", l: lang === "en" ? "Customer Satisfaction" : "Satisfacción del Cliente" },
            { icon: Sparkles, n: "0", l: lang === "en" ? "Premade Ingredients" : "Ingredientes Prefabricados" },
            { icon: Heart, n: "Family", l: lang === "en" ? "Owned & Operated" : "Familiar" },
            { icon: Award, n: "TX", l: lang === "en" ? "Wide Service Area" : "Área de Servicio" },
          ].map(({ icon: Icon, n, l }) => (
            <div key={l} className="bg-card rounded-3xl p-7 text-center shadow-card">
              <Icon className="h-9 w-9 mx-auto text-primary" />
              <p className="font-display text-5xl mt-3 text-gradient-gold">{n}</p>
              <p className="text-sm text-muted-foreground mt-1">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-cream text-center">
        <Link to="/book" className="inline-flex rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-warm hover:brightness-110">
          {tr("cta_book")}
        </Link>
      </section>
    </div>
  );
}
