import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { NAV_LINKS, waLink, GENERAL_MESSAGE } from "@/site.config";
import { trackEvent } from "@/lib/analytics";

const Header = () => {
  const location = useLocation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(
    () => scrollY.on("change", (y) => setScrolled(y > 40)),
    [scrollY],
  );

  return (
    <motion.header
      data-testid="site-header"
      initial={{ y: "-130%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="site-nav-position fixed inset-x-0 z-50 flex justify-center"
    >
      <div
        className={`site-nav-pill flex w-fit max-w-full items-center gap-1 rounded-full border p-1.5 backdrop-blur-2xl transition-all duration-500 md:gap-3 md:py-2 md:pl-2 md:pr-2 ${
          scrolled
            ? "border-appborder bg-app/85 shadow-[0_10px_44px_-12px_rgba(4,47,75,0.4)]"
            : "border-white/20 bg-[var(--accent-deep)]/40 shadow-[0_10px_44px_-12px_rgba(0,0,0,0.55)]"
        }`}
      >
        <Link
          to="/"
          data-testid="header-logo"
          aria-label="SurfKarnataka home"
          className="flex shrink-0 items-center rounded-full bg-white p-0.5 ring-1 ring-black/10"
        >
          <Logo className="h-9 w-9 rounded-full object-cover md:h-10 md:w-10" />
        </Link>

        <nav
          className="flex min-w-0 items-center gap-0.5 md:gap-2"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((l) => {
            const active =
              l.to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                data-testid={`nav-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-11 items-center rounded-full px-2 text-xs font-bold sm:px-3 transition-colors duration-300 md:px-4 md:text-sm ${
                  active
                    ? scrolled
                      ? "text-strong"
                      : "text-white"
                    : scrolled
                      ? "text-muted hover:text-strong"
                      : "text-white/90 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className={`absolute inset-0 rounded-full ${
                      scrolled ? "bg-[var(--secondary)]/70" : "bg-surface/15"
                    }`}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <ThemeToggle scrolled={scrolled} />
        <a
          href={waLink(GENERAL_MESSAGE)}
          data-testid="header-book-session-btn"
          onClick={() => trackEvent("whatsapp_click", { source: "header" })}
          className="hidden shrink-0 items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-brand-text transition-colors duration-300 hover:bg-brand-hover sm:inline-flex md:text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          Book
        </a>
      </div>
    </motion.header>
  );
};

export default Header;
