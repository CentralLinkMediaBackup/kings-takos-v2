import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { Crown, Menu, X } from "lucide-react";
import { useState } from "react";

export function SiteHeader() {
  const { lang, setLang, tr } = useLang();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: tr("nav_home") },
    { to: "/packages", label: tr("nav_packages") },
    { to: "/gallery", label: tr("nav_gallery") },
    { to: "/about", label: tr("nav_about") },
    { to: "/contact", label: tr("nav_contact") },
  ] as const;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-charcoal/85 text-cream border-b border-gold/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 group">
          <Crown className="h-7 w-7 text-gold transition-transform group-hover:rotate-12" />
          <span className="font-display text-2xl tracking-wider">
            KING'S <span className="text-gold">TAKOS</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 font-medium">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="relative text-cream/85 hover:text-gold transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-gold after:transition-all hover:after:w-full"
              activeProps={{ className: "text-gold after:w-full" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "en" ? "es" : "en")}
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-gold/40 px-3 py-1 text-xs font-bold tracking-wider hover:bg-gold hover:text-charcoal transition"
            aria-label="Toggle language"
          >
            <span className={lang === "en" ? "text-gold" : "opacity-50"}>EN</span>
            <span className="opacity-40">/</span>
            <span className={lang === "es" ? "text-gold" : "opacity-50"}>ES</span>
          </button>
          <Link
            to="/book"
            className="hidden sm:inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:brightness-110 transition shadow-warm"
          >
            {tr("nav_book")}
          </Link>
          <button
            className="md:hidden p-2 text-cream"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gold/20 bg-charcoal/95">
          <div className="px-4 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-cream/90 hover:text-gold"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/book"
              onClick={() => setOpen(false)}
              className="rounded-full bg-primary px-4 py-2 text-center font-bold text-primary-foreground"
            >
              {tr("nav_book")}
            </Link>
            <button
              onClick={() => setLang(lang === "en" ? "es" : "en")}
              className="rounded-full border border-gold/40 px-3 py-2 text-sm font-bold"
            >
              {lang === "en" ? "Cambiar a Español" : "Switch to English"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
