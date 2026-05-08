import type { PackageData } from "@/lib/packages";
import { useLang } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { Check, Crown } from "lucide-react";

export function PackageCard({ pkg, featured }: { pkg: PackageData; featured?: boolean }) {
  const { lang, tr } = useLang();
  const data = pkg[lang];

  return (
    <div className="card-flip h-[520px] group">
      <div className="card-flip-inner relative h-full w-full">
        {/* FRONT */}
        <div
          className={`card-flip-front absolute inset-0 rounded-3xl p-8 flex flex-col justify-between shadow-card border ${
            featured
              ? "bg-gradient-to-br from-charcoal to-[oklch(0.22_0.04_40)] text-cream border-gold/40"
              : "bg-card text-card-foreground border-border"
          }`}
        >
          {featured && (
            <div className="absolute -top-3 right-6 rounded-full bg-gradient-gold px-3 py-1 text-xs font-bold text-charcoal flex items-center gap-1">
              <Crown className="h-3 w-3" /> MOST BOOKED
            </div>
          )}
          <div>
            <p className={`text-sm uppercase tracking-[0.2em] ${featured ? "text-gold" : "text-primary"}`}>
              {data.title}
            </p>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-7xl">{pkg.size}</span>
              <span className="text-sm opacity-70">{tr("per_people")}</span>
            </div>
            <div className="mt-4 font-display text-5xl text-gradient-gold">{pkg.price}</div>
            <p className={`mt-4 text-base ${featured ? "text-cream/80" : "text-muted-foreground"}`}>
              {data.meats}
            </p>
            <p className={`mt-1 text-sm ${featured ? "text-gold/80" : "text-primary/80"}`}>
              {data.service}
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/book"
              search={{ pkg: pkg.id }}
              className={`rounded-full px-5 py-3 text-center font-bold transition shadow-warm ${
                featured
                  ? "bg-gold text-charcoal hover:brightness-110"
                  : "bg-primary text-primary-foreground hover:brightness-110"
              }`}
            >
              {tr("cta_book")}
            </Link>
            <p className={`text-center text-xs ${featured ? "text-cream/60" : "text-muted-foreground"}`}>
              {tr("reveal_includes")}
            </p>
          </div>
        </div>

        {/* BACK */}
        <div className="card-flip-back absolute inset-0 rounded-3xl p-7 bg-primary text-primary-foreground shadow-warm overflow-hidden">
          <p className="font-display text-2xl text-gold">{data.title}</p>
          <p className="text-sm opacity-80 mb-4">{pkg.size} {tr("per_people")} · {pkg.price}</p>
          <ul className="space-y-2 text-sm">
            {data.includes.map((item) => (
              <li key={item} className="flex gap-2">
                <Check className="h-4 w-4 mt-0.5 text-gold flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
