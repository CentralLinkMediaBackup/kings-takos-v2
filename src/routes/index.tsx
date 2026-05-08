import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { packages } from "@/lib/packages";
import { PackageCard } from "@/components/PackageCard";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import griddle from "@/assets/live-griddle.png";
import salsas from "@/assets/salsas-bar.png";
import toppings from "@/assets/toppings-trio.png";
import aguas from "@/assets/aguas-frescas.png";
import { Award, Flame, Sparkles, Users, ChefHat, Quote } from "lucide-react";

// ─── Drop your video file in src/assets/ and update this path ───────────────
// Example: import heroVideo from "@/assets/hero.mp4";
// Then replace HERO_VIDEO below with: heroVideo
const HERO_VIDEO = ""; // leave empty until you add the video
// ─────────────────────────────────────────────────────────────────────────────

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "King's Takos — Live Taco Catering in Dallas, TX" },
      { name: "description", content: "Fresh tacos made live at your event. Family-owned catering in Dallas serving most of Texas. Book your fiesta today." },
      { property: "og:title", content: "King's Takos — Live Taco Catering" },
      { property: "og:description", content: "Fresh tacos. Live on-site. Dallas, TX." },
    ],
  }),
  component: HomePage,
});

const heroImages = [griddle, salsas, toppings, aguas];

function HomePage() {
  const { tr, lang } = useLang();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (HERO_VIDEO) return; // no slideshow when video is active
    const i = setInterval(() => setIdx((v) => (v + 1) % heroImages.length), 4500);
    return () => clearInterval(i);
  }, []);

  const tickerText = tr("ticker");

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[640px] overflow-hidden text-cream">

        {/* VIDEO background — shown when HERO_VIDEO is set */}
        {HERO_VIDEO ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            src={HERO_VIDEO}
          />
        ) : (
          /* Rotating photo fallback until video is provided */
          heroImages.map((src, i) => (
            <div
              key={i}
              className="absolute inset-0"
              style={{
                opacity: i === idx ? 1 : 0,
                backgroundImage: `url(${src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                transform: i === idx ? "scale(1.08)" : "scale(1)",
                transition: "opacity 1.5s ease, transform 6s ease",
              }}
            />
          ))
        )}

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-charcoal/45" />

        {/* Floating emojis */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute top-[20%] left-[8%] text-5xl animate-float" style={{ animationDelay: "0s" }}>🌮</span>
          <span className="absolute top-[60%] left-[85%] text-6xl animate-float" style={{ animationDelay: "1.2s" }}>🌶️</span>
          <span className="absolute top-[80%] left-[12%] text-5xl animate-float" style={{ animationDelay: "0.6s" }}>🍋</span>
          <span className="absolute top-[15%] right-[10%] text-5xl animate-float" style={{ animationDelay: "1.8s" }}>🥑</span>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-gold/15 backdrop-blur border border-gold/40 px-4 py-1.5 text-xs font-bold tracking-[0.25em] text-gold uppercase"
          >
            <Award className="h-3.5 w-3.5" /> {tr("badge_satisfaction")}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95]"
          >
            {tr("tagline").split("|")[0]}
            <span className="block text-gradient-gold mt-2">{tr("tagline").split("|")[1] ?? ""}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-2xl text-lg text-cream/85"
          >
            {tr("sub_tagline")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/book" className="rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground hover:brightness-110 shadow-warm transition">
              {tr("cta_book")}
            </Link>
            <Link to="/packages" className="rounded-full border-2 border-gold/60 bg-charcoal/40 backdrop-blur px-8 py-4 text-lg font-bold text-gold hover:bg-gold hover:text-charcoal transition">
              {tr("cta_packages")}
            </Link>
          </motion.div>

          {/* Slide indicators — only shown in photo fallback mode */}
          {!HERO_VIDEO && (
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
              {heroImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`h-1.5 rounded-full transition-all ${i === idx ? "w-10 bg-gold" : "w-4 bg-cream/40"}`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── TICKER (InfiniteSlider) ── */}
      <div className="bg-primary text-primary-foreground py-3 border-y-4 border-gold overflow-hidden">
        <div className="relative">
          <InfiniteSlider duration={35} durationOnHover={70} gap={0}>
            <span className="font-display text-2xl tracking-[0.3em] whitespace-nowrap pr-0">
              {tickerText}
            </span>
          </InfiniteSlider>
          <ProgressiveBlur
            className="pointer-events-none absolute left-0 top-0 h-full w-16"
            direction="left"
            blurIntensity={0.6}
          />
          <ProgressiveBlur
            className="pointer-events-none absolute right-0 top-0 h-full w-16"
            direction="right"
            blurIntensity={0.6}
          />
        </div>
      </div>

      {/* ── TRUST STRIP ── */}
      <section className="py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Flame, label: tr("badge_fresh") },
            { icon: Sparkles, label: tr("badge_premium") },
            { icon: Award, label: tr("badge_satisfaction") },
            { icon: Users, label: tr("badge_bilingual") },
          ].map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="mx-auto h-16 w-16 grid place-items-center rounded-full bg-gradient-gold shadow-warm group-hover:scale-110 transition">
                <Icon className="h-7 w-7 text-charcoal" />
              </div>
              <p className="mt-4 font-display text-xl tracking-wide">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── PACKAGES PREVIEW ── */}
      <section className="py-20 bg-gradient-to-b from-cream to-secondary">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-14">
            <p className="text-primary font-bold tracking-[0.3em] text-sm">{lang === "en" ? "PACKAGES" : "PAQUETES"}</p>
            <h2 className="font-display text-5xl md:text-6xl mt-2">{tr("packages_title")}</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">{tr("packages_sub")}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {packages.map((p, i) => (
              <PackageCard key={p.id} pkg={p} featured={i === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── IMAGE COLLAGE ── */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-12 gap-4 h-[640px]">
            <div className="md:col-span-7 md:row-span-2 relative overflow-hidden rounded-3xl group">
              <img src={griddle} alt="Live taco griddle at event" className="absolute inset-0 h-full w-full object-cover hover-zoom" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent" />
              <div className="absolute bottom-6 left-6 text-cream">
                <p className="font-display text-3xl">Live on the comal</p>
                <p className="text-sm text-cream/80">Tortillas warmed to order — never premade.</p>
              </div>
              <div className="absolute top-6 right-6 h-3 w-3 rounded-full bg-primary animate-sizzle" />
              <div className="absolute top-10 right-10 h-2 w-2 rounded-full bg-gold animate-sizzle" style={{ animationDelay: "0.3s" }} />
            </div>
            <div className="md:col-span-5 relative overflow-hidden rounded-3xl group">
              <img src={salsas} alt="Fresh salsa bar" className="absolute inset-0 h-full w-full object-cover hover-zoom" />
            </div>
            <div className="md:col-span-3 relative overflow-hidden rounded-3xl group">
              <img src={toppings} alt="Fresh toppings" className="absolute inset-0 h-full w-full object-cover hover-zoom" />
            </div>
            <div className="md:col-span-2 relative overflow-hidden rounded-3xl bg-charcoal text-cream p-5 flex flex-col justify-between">
              <ChefHat className="h-8 w-8 text-gold" />
              <p className="font-display text-3xl leading-tight">Cut. Grilled. Served.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <Testimonials />

      {/* ── BOTTOM CTA ── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[oklch(0.32_0.15_25)]" />
        <div className="relative max-w-4xl mx-auto text-center px-6 text-cream">
          <Quote className="h-10 w-10 mx-auto text-gold opacity-60" />
          <h2 className="font-display text-4xl md:text-6xl mt-4">
            {lang === "en" ? "Let's make your event unforgettable." : "Hagamos tu evento inolvidable."}
          </h2>
          <p className="mt-4 text-cream/85 max-w-xl mx-auto">{tr("distance_note")}</p>
          <Link to="/book" className="mt-8 inline-flex rounded-full bg-gold text-charcoal px-10 py-4 text-lg font-bold hover:scale-105 transition shadow-warm">
            {tr("cta_book")} →
          </Link>
        </div>
      </section>
    </div>
  );
}

function Testimonials() {
  const { tr, lang } = useLang();
  const items = lang === "en"
    ? [
        { name: "Maria G.", role: "Birthday party · Plano", text: "Best tacos al pastor we've ever had. Guests would not stop talking about the live griddle. Worth every penny." },
        { name: "James R.", role: "Corporate lunch · Dallas", text: "Showed up early, set up clean, and fed 75 people in under 90 minutes. The team was professional and bilingual." },
        { name: "Sofia L.", role: "Wedding · Fort Worth", text: "We wanted authentic, not catered-style — King's Takos delivered. Fresh aguas frescas were a hit." },
      ]
    : [
        { name: "María G.", role: "Cumpleaños · Plano", text: "Los mejores tacos al pastor. Los invitados no dejaban de hablar del comal en vivo. Vale cada centavo." },
        { name: "James R.", role: "Comida corporativa · Dallas", text: "Llegaron temprano, montaron limpio y alimentaron a 75 personas en 90 minutos. Equipo profesional y bilingüe." },
        { name: "Sofía L.", role: "Boda · Fort Worth", text: "Queríamos algo auténtico, no estilo banquete — King's Takos cumplió. Las aguas frescas fueron un éxito." },
      ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, [items.length]);
  return (
    <section className="py-20 bg-cream">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-primary font-bold tracking-[0.3em] text-sm">★ ★ ★ ★ ★</p>
        <h2 className="font-display text-4xl md:text-5xl mt-2">{tr("testimonials_title")}</h2>
        <div className="mt-10 relative h-56">
          {items.map((t, k) => (
            <blockquote
              key={k}
              className="absolute inset-0 transition-opacity duration-700"
              style={{ opacity: k === i ? 1 : 0 }}
            >
              <p className="text-xl md:text-2xl italic text-foreground/90 leading-relaxed">"{t.text}"</p>
              <footer className="mt-6">
                <p className="font-display text-2xl text-primary">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {items.map((_, k) => (
            <button key={k} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-3 bg-border"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
