import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { PHONE, WHATSAPP, EMAIL } from "@/lib/packages";
import { packages } from "@/lib/packages";
import { Phone, MessageCircle, MapPin, Mail, Check } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact King's Takos — Dallas Taco Catering" },
      { name: "description", content: "Call, text, WhatsApp, or email King's Takos. Based in Dallas, TX. Serving most of Texas. Bilingual team." },
      { property: "og:title", content: "Contact King's Takos" },
      { property: "og:description", content: "Reach the King's Takos team in Dallas, TX. Reply within hours." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { tr, lang } = useLang();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const pkg = packages.find((p) => p.id === data.pkg);
    const lines = [
      `*New contact — King's Takos*`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Event type: ${data.event_type}`,
      `Date: ${data.date}`,
      `Guests: ${data.guests}`,
      `Location: ${data.location}`,
      pkg ? `Package: ${pkg[lang].title} · ${pkg.size} people · ${pkg.price}` : "",
      data.message ? `Notes: ${data.message}` : "",
    ].filter(Boolean);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
    setSubmitted(true);
  }

  return (
    <div className="bg-cream">
      <section className="py-20 border-b border-border text-center">
        <p className="text-primary font-bold tracking-[0.3em] text-sm">{lang === "en" ? "GET IN TOUCH" : "CONTÁCTANOS"}</p>
        <h1 className="font-display text-5xl md:text-7xl mt-2">{tr("contact_title")}</h1>
        <p className="mt-3 text-muted-foreground">{tr("contact_sub")}</p>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1fr_420px] gap-10">

          {/* FORM */}
          <div className="bg-card rounded-3xl shadow-card border border-border p-8 md:p-10">
            {submitted ? (
              <div className="text-center py-14">
                <div className="mx-auto h-16 w-16 grid place-items-center rounded-full bg-lime text-charcoal">
                  <Check className="h-8 w-8" />
                </div>
                <h2 className="font-display text-3xl mt-5">{tr("form_success")}</h2>
                <p className="text-muted-foreground mt-2">{lang === "en" ? "Check WhatsApp — your message was sent." : "Revisa WhatsApp — tu mensaje fue enviado."}</p>
                <div className="mt-6 flex justify-center gap-3 flex-wrap">
                  <a href={`tel:${PHONE}`} className="rounded-full bg-primary text-primary-foreground px-6 py-3 font-bold inline-flex items-center gap-2">
                    <Phone className="h-4 w-4" /> {tr("cta_call")}
                  </a>
                  <a href={`https://wa.me/${WHATSAPP}`} className="rounded-full bg-lime text-charcoal px-6 py-3 font-bold inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
                <Field label={tr("form_name")} name="name" required />
                <Field label={tr("form_phone")} name="phone" type="tel" required />
                <Field label={tr("form_email")} name="email" type="email" required />
                <div>
                  <label className="block text-sm font-bold mb-1.5">
                    {tr("form_event_type")} <span className="text-primary">*</span>
                  </label>
                  <select name="event_type" required className="w-full rounded-xl border border-input bg-background px-4 py-3 focus:border-primary focus:outline-none">
                    <option value="">{lang === "en" ? "Select event type" : "Selecciona tipo de evento"}</option>
                    <option value="birthday">{tr("form_event_birthday")}</option>
                    <option value="corporate">{tr("form_event_corporate")}</option>
                    <option value="wedding">{tr("form_event_wedding")}</option>
                    <option value="quinceanera">{tr("form_event_quinceanera")}</option>
                    <option value="graduation">{tr("form_event_graduation")}</option>
                    <option value="other">{tr("form_event_other")}</option>
                  </select>
                </div>
                <Field label={tr("form_date")} name="date" type="date" required />
                <div>
                  <label className="block text-sm font-bold mb-1.5">
                    {tr("form_guests")} <span className="text-primary">*</span>
                  </label>
                  <select name="guests" required className="w-full rounded-xl border border-input bg-background px-4 py-3 focus:border-primary focus:outline-none">
                    <option value="">-- {lang === "en" ? "Select" : "Selecciona"} --</option>
                    <option value="40-50">40–50 {tr("per_people")} — $900</option>
                    <option value="60-70">60–70 {tr("per_people")} — $1,200</option>
                    <option value="80-100">80–100 {tr("per_people")} — $2,000</option>
                    <option value="other">{lang === "en" ? "Other (contact us)" : "Otro (contáctanos)"}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1.5">{tr("form_package")}</label>
                  <select name="pkg" className="w-full rounded-xl border border-input bg-background px-4 py-3 focus:border-primary focus:outline-none">
                    <option value="">{lang === "en" ? "Not sure yet" : "Aún no sé"}</option>
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>{p[lang].title} · {p.size} {tr("per_people")} · {p.price}</option>
                    ))}
                  </select>
                </div>
                <Field label={tr("form_location")} name="location" required />
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold mb-1.5">{tr("form_message")}</label>
                  <textarea name="message" rows={4} maxLength={1000} className="w-full rounded-xl border border-input bg-background px-4 py-3 focus:border-primary focus:outline-none" />
                </div>
                <button type="submit" className="sm:col-span-2 rounded-full bg-primary text-primary-foreground px-6 py-4 font-bold text-lg shadow-warm hover:brightness-110 transition">
                  {tr("form_submit")} →
                </button>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="space-y-5">
            <a href={`tel:${PHONE}`} className="flex items-center gap-4 p-6 rounded-2xl bg-card shadow-card hover:shadow-warm transition group">
              <div className="h-12 w-12 grid place-items-center rounded-full bg-primary text-primary-foreground group-hover:scale-110 transition">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-2xl">{tr("cta_call")}</p>
                <p className="text-muted-foreground">214.622.5023</p>
              </div>
            </a>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-6 rounded-2xl bg-card shadow-card hover:shadow-warm transition group">
              <div className="h-12 w-12 grid place-items-center rounded-full bg-lime text-charcoal group-hover:scale-110 transition">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-2xl">WhatsApp</p>
                <p className="text-muted-foreground">{lang === "en" ? "Fastest response" : "Respuesta más rápida"}</p>
              </div>
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 p-6 rounded-2xl bg-card shadow-card hover:shadow-warm transition group">
              <div className="h-12 w-12 grid place-items-center rounded-full bg-gold text-charcoal group-hover:scale-110 transition">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-2xl">Email</p>
                <p className="text-muted-foreground">{EMAIL}</p>
              </div>
            </a>
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-charcoal text-cream">
              <div className="h-12 w-12 grid place-items-center rounded-full bg-gold text-charcoal">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-2xl text-gold">Dallas, TX</p>
                <p className="text-cream/70 text-sm">{tr("distance_note")}</p>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-card border border-border">
              <iframe
                title="Dallas, TX map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d429405.9836044693!2d-97.18025!3d32.7766642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e991a5f95e6e1%3A0xfff38fc23a0a1748!2sDallas%2C%20TX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                className="w-full"
                style={{ height: 280 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-bold mb-1.5">
        {label}{required && <span className="text-primary"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 focus:border-primary focus:outline-none"
      />
    </div>
  );
}
