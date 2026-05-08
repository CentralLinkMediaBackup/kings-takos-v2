import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { useLang } from "@/lib/i18n";
import { packages, PHONE, WHATSAPP } from "@/lib/packages";
import { Check, MessageCircle, Phone } from "lucide-react";

const searchSchema = z.object({ pkg: z.string().optional() });

export const Route = createFileRoute("/book")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Book Your Event — King's Takos" },
      { name: "description", content: "Request a free quote for live taco catering in Dallas or anywhere in Texas. Quick reply, bilingual team." },
      { property: "og:title", content: "Book King's Takos" },
      { property: "og:description", content: "Request your live taco catering quote." },
    ],
  }),
  component: BookPage,
});

const formSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(30),
  date: z.string().min(1),
  guests: z.string().min(1),
  location: z.string().trim().min(1).max(120),
  pkg: z.string().min(1),
  message: z.string().trim().max(1000).optional(),
});

function BookPage() {
  const { tr, lang } = useLang();
  const search = Route.useSearch();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pkgId, setPkgId] = useState<string>(search.pkg ?? packages[1].id);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const parsed = formSchema.safeParse(data);
    if (!parsed.success) {
      setError(lang === "en" ? "Please complete all required fields." : "Por favor completa todos los campos.");
      return;
    }
    // Build WhatsApp message
    const p = packages.find((x) => x.id === parsed.data.pkg);
    const lines = [
      `*New booking request — King's Takos*`,
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      `Phone: ${parsed.data.phone}`,
      `Date: ${parsed.data.date}`,
      `Guests: ${parsed.data.guests}`,
      `Location: ${parsed.data.location}`,
      `Package: ${p?.size ?? ""} (${p?.price ?? ""})`,
      parsed.data.message ? `Message: ${parsed.data.message}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank");
    setSubmitted(true);
  }

  const selected = packages.find((p) => p.id === pkgId)!;

  return (
    <div className="bg-cream">
      <section className="py-16 border-b border-border text-center">
        <p className="text-primary font-bold tracking-[0.3em] text-sm">{lang === "en" ? "BOOK YOUR EVENT" : "RESERVA TU EVENTO"}</p>
        <h1 className="font-display text-5xl md:text-7xl mt-2">{tr("nav_book")}</h1>
        <p className="mt-3 text-muted-foreground">{tr("contact_sub")}</p>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-[1fr_380px] gap-10">
          <div className="bg-card rounded-3xl shadow-card p-8 md:p-10 border border-border">
            {submitted ? (
              <div className="text-center py-12">
                <div className="mx-auto h-16 w-16 grid place-items-center rounded-full bg-lime text-charcoal">
                  <Check className="h-8 w-8" />
                </div>
                <h2 className="font-display text-3xl mt-5">{tr("form_success")}</h2>
                <div className="mt-6 flex justify-center gap-3">
                  <a href={`tel:${PHONE}`} className="rounded-full bg-primary text-primary-foreground px-6 py-3 font-bold inline-flex items-center gap-2"><Phone className="h-4 w-4" /> {tr("cta_call")}</a>
                  <a href={`https://wa.me/${WHATSAPP}`} className="rounded-full bg-lime text-charcoal px-6 py-3 font-bold inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-5">
                <Field label={tr("form_name")} name="name" required />
                <Field label={tr("form_phone")} name="phone" type="tel" required />
                <Field label={tr("form_email")} name="email" type="email" required />
                <Field label={tr("form_date")} name="date" type="date" required />
                <Field label={tr("form_guests")} name="guests" type="number" min={1} required />
                <Field label={tr("form_location")} name="location" required />
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold mb-1.5">{tr("form_package")}</label>
                  <select
                    name="pkg"
                    value={pkgId}
                    onChange={(e) => setPkgId(e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 focus:border-primary focus:outline-none"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p[lang].title} · {p.size} {tr("per_people")} · {p.price}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold mb-1.5">{tr("form_message")}</label>
                  <textarea name="message" rows={4} maxLength={1000} className="w-full rounded-xl border border-input bg-background px-4 py-3 focus:border-primary focus:outline-none" />
                </div>
                {error && <p className="sm:col-span-2 text-sm text-destructive">{error}</p>}
                <button type="submit" className="sm:col-span-2 rounded-full bg-primary text-primary-foreground px-6 py-4 font-bold text-lg shadow-warm hover:brightness-110 transition">
                  {tr("form_submit")} →
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-5">
            <div className="rounded-3xl bg-charcoal text-cream p-7 shadow-warm">
              <p className="text-gold text-xs tracking-[0.3em] font-bold">{lang === "en" ? "SELECTED" : "SELECCIONADO"}</p>
              <p className="font-display text-3xl mt-2">{selected[lang].title}</p>
              <p className="text-cream/80 mt-1">{selected.size} {tr("per_people")}</p>
              <p className="font-display text-5xl text-gradient-gold mt-3">{selected.price}</p>
              <p className="text-sm text-cream/70 mt-2">{selected[lang].meats}</p>
            </div>
            <div className="rounded-3xl bg-card border border-border p-6">
              <p className="font-bold text-sm">{tr("distance_note")}</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function Field({ label, name, type = "text", required, min }: { label: string; name: string; type?: string; required?: boolean; min?: number }) {
  return (
    <div>
      <label className="block text-sm font-bold mb-1.5">{label}{required && <span className="text-primary"> *</span>}</label>
      <input
        name={name}
        type={type}
        required={required}
        min={min}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 focus:border-primary focus:outline-none"
      />
    </div>
  );
}
