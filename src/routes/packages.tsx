import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { packages } from "@/lib/packages";
import { PackageCard } from "@/components/PackageCard";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Catering Packages — King's Takos Dallas" },
      { name: "description", content: "Three live taco catering packages for 40 to 100 guests. Fresh meats, aguas frescas, salsas, and full setup." },
      { property: "og:title", content: "Catering Packages — King's Takos" },
      { property: "og:description", content: "Live taco catering packages from $900 to $2,000. Dallas, TX." },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  const { tr, lang } = useLang();
  return (
    <div className="bg-cream">
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-primary font-bold tracking-[0.3em] text-sm">{lang === "en" ? "MENU" : "MENÚ"}</p>
          <h1 className="font-display text-5xl md:text-7xl mt-2">{tr("packages_title")}</h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">{tr("packages_sub")}</p>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-7">
          {packages.map((p, i) => (
            <PackageCard key={p.id} pkg={p} featured={i === 1} />
          ))}
        </div>
        <div className="mt-12 mx-auto max-w-3xl px-6 text-center text-sm text-muted-foreground">
          {tr("distance_note")}
        </div>
      </section>
    </div>
  );
}
