import { Phone, MessageCircle } from "lucide-react";
import { PHONE, WHATSAPP } from "@/lib/packages";

export function FloatingCTAs() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="grid place-items-center rounded-full bg-lime text-charcoal shadow-warm hover:scale-110 transition"
        style={{ height: 52, width: 52 }}
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={`tel:${PHONE}`}
        aria-label="Call"
        className="grid place-items-center rounded-full bg-primary text-primary-foreground shadow-warm hover:scale-110 transition animate-blink"
        style={{ height: 52, width: 52 }}
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
