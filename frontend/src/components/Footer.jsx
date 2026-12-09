import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import { BUSINESS, NAV_LINKS } from "@/site.config";
import { trackEvent } from "@/lib/analytics";

const Footer = () => (
  <footer data-testid="site-footer" className="site-footer bg-[var(--accent-deep)] text-white">
    <div className="site-shell site-footer__inner">
      <div className="site-footer__top">
        <div className="flex min-w-0 items-center gap-3">
          <Logo className="h-10 w-10 shrink-0 rounded-full bg-white object-cover p-0.5" alt="" />
          <div className="min-w-0">
            <p className="text-sm font-extrabold">{BUSINESS.legalName}</p>
            <p className="text-xs text-white/80">Dubbansasi, Gokarna</p>
          </div>
        </div>
        <nav aria-label="Footer navigation" className="site-footer__links">
          {NAV_LINKS.map(({ to, label }) => (
            <Link key={to} to={to} data-testid={`footer-nav-${label.toLowerCase()}`} className="site-footer__link">
              {label}
            </Link>
          ))}
        </nav>
        <div className="site-footer__links">
          <a href={BUSINESS.phoneHref} data-testid="footer-phone-link"
            onClick={() => trackEvent("call_click", { source: "footer" })} className="site-footer__link">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" /> Call
          </a>
          <a href={BUSINESS.mapsDirections} target="_blank" rel="noopener noreferrer"
            data-testid="footer-directions-link" className="site-footer__link">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Directions
          </a>
        </div>
      </div>
      <p data-testid="footer-copyright" className="mt-1 border-t border-white/20 pt-3 text-xs text-white/75 md:mt-3">
        © {new Date().getFullYear()} {BUSINESS.legalName}
      </p>
    </div>
  </footer>
);

export default Footer;
