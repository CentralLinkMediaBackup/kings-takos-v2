import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { PHONE, WHATSAPP, EMAIL } from "@/lib/packages";
import { Crown, Phone, MessageCircle, MapPin, Mail } from "lucide-react";

export function SiteFooter() {
  const { tr } = useLang();
  return (
    <footer className="bg-charcoal text-cream/80 mt-20">
      <div className="h-2 stripes-mx" />
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <Crown className="h-7 w-7 text-gold" />
            <span className="font-display text-2xl tracking-wider text-cream">
              KING'S <span className="text-gold">TAKOS</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">{tr("distance_note")}</p>
        </div>
        <div>
          <h4 className="text-gold text-lg font-display tracking-wider">Menu</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/packages" className="hover:text-gold">{tr("nav_packages")}</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">{tr("nav_gallery")}</Link></li>
            <li><Link to="/about" className="hover:text-gold">{tr("nav_about")}</Link></li>
            <li><Link to="/contact" className="hover:text-gold">{tr("nav_contact")}</Link></li>
            <li><Link to="/book" className="hover:text-gold">{tr("nav_book")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gold text-lg font-display tracking-wider">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Dallas, TX</li>
            <li><a href={`tel:${PHONE}`} className="flex items-center gap-2 hover:text-gold"><Phone className="h-4 w-4" /> 214.622.5023</a></li>
            <li><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-gold"><MessageCircle className="h-4 w-4" /> WhatsApp</a></li>
            <li><a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-gold"><Mail className="h-4 w-4" /> {EMAIL}</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gold text-lg font-display tracking-wider">Hours</h4>
          <p className="mt-3 text-sm">Available 7 days / week<br/>Bookings 24h response</p>
        </div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} King's Takos. {tr("footer_rights")}
      </div>
    </footer>
  );
}
