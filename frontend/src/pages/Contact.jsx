import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Instagram,
  MapPin,
  ExternalLink,
  Send,
} from "lucide-react";
import Seo from "@/components/Seo";
import HeroBackdrop from "@/components/HeroBackdrop";
import Reveal from "@/components/Reveal";
import { BUSINESS, EXPERIENCES, waLink, bookingMessage } from "@/site.config";
import { trackEvent } from "@/lib/analytics";

const inputClass =
  "min-w-0 w-full rounded-xl border border-appborder bg-surface px-4 py-3.5 text-base text-strong placeholder:text-muted focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/15";

const schoolDate = (now = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const part = (type) => parts.find((item) => item.type === type).value;
  return part("year") + "-" + part("month") + "-" + part("day");
};

const draftMessage = (form) => {
  const details = [
    ["Name", form.name],
    ["Interested in", form.experience],
    ["Preferred date", form.date],
    ["Number of participants", form.participants],
    ["Message", form.message],
  ].filter(([, value]) => value.trim()).map(([label, value]) => label + ": " + value.trim());
  return [
    "Hi SurfKarnataka! I'd like to enquire about a surfing session in Gokarna.",
    details.join("\n"),
    "Please share the available sessions and pricing.",
  ].filter(Boolean).join("\n\n");
};

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    experience: "",
    date: "",
    participants: "",
    message: "",
  });

  const [formError, setFormError] = useState("");
  const set = (key) => (e) => {
    const { value } = e.target;
    setForm((f) => ({ ...f, [key]: value }));
    setFormError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.date && form.date < schoolDate()) {
      setFormError("Choose a date that is today or later in Gokarna.");
      return;
    }
    const count = Number(form.participants);
    if (form.participants && (!Number.isSafeInteger(count) || count < 1)) {
      setFormError("Enter a whole number of participants, at least 1.");
      return;
    }
    trackEvent("whatsapp_draft_requested", { experience: form.experience || "general" });
    window.location.assign(waLink(draftMessage(form)));
  };

  return (
    <>
      <Seo page="/contact" />

      <section className="photo-hero pb-11 pt-32 md:pb-24 md:pt-48">
        <HeroBackdrop scene="contact" />
        <div className="site-shell relative">
          <Reveal><p className="eyebrow text-[var(--secondary)]">Contact</p></Reveal>
          <Reveal delay={0.1}>
            <h1 className="site-hero-title site-hero-title--inner mt-4 max-w-3xl font-display font-semibold">
              Let's Get You Into The Water.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
              Questions about lessons or conditions this week? Reach out — we
              reply personally, usually on WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="site-section">
        <div className="site-shell grid gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          <div>
            <Reveal>
              <h2 className="font-display text-3xl font-medium tracking-tight text-strong md:text-4xl">
                {BUSINESS.legalName}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <address className="mt-6 text-base not-italic leading-relaxed text-body">
                {BUSINESS.addressLines.map((line) => (
                  <span key={line}>{line}<br /></span>
                ))}
              </address>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-5 grid gap-2 sm:grid-cols-2 sm:gap-4">
                <a
                  href={BUSINESS.phoneHref}
                  data-testid="contact-call-btn"
                  onClick={() => trackEvent("call_click", { source: "contact_page" })}
                  className="flex items-center gap-3 rounded-2xl border border-appborder bg-surface p-3.5 sm:p-5 transition-colors duration-300 hover:border-[var(--accent)]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted">Call Now</span>
                    <span className="mt-1 block text-sm font-semibold text-strong">{BUSINESS.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={waLink(bookingMessage("surfing"))}
                  data-testid="contact-whatsapp-btn"
                  onClick={() => trackEvent("whatsapp_click", { source: "contact_page" })}
                  className="flex items-center gap-3 rounded-2xl border border-appborder bg-surface p-3.5 sm:p-5 transition-colors duration-300 hover:border-[var(--accent)]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted">Chat on WhatsApp</span>
                    <span className="mt-1 block text-sm font-semibold text-strong">{BUSINESS.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={BUSINESS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-instagram-btn"
                  className="flex items-center gap-3 rounded-2xl border border-appborder bg-surface p-3.5 sm:p-5 transition-colors duration-300 hover:border-[var(--accent)]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted">Instagram</span>
                    <span className="mt-1 block text-sm font-semibold text-strong">{BUSINESS.instagramHandle}</span>
                  </span>
                </a>
                <a
                  href={BUSINESS.mapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-directions-btn"
                  className="flex items-center gap-3 rounded-2xl border border-appborder bg-surface p-3.5 sm:p-5 transition-colors duration-300 hover:border-[var(--accent)]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] text-strong">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted">Get Directions</span>
                    <span className="mt-1 block text-sm font-semibold text-strong">Gokarna, Karnataka</span>
                  </span>
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <a
                href={BUSINESS.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-google-business-link"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-strong transition-colors duration-300 hover:text-brand"
              >
                Find us on Google Business <ExternalLink className="h-4 w-4" />
              </a>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-5 overflow-hidden md:mt-8 rounded-2xl border border-appborder">
                <iframe
                  title="Map showing SurfKarnataka in Gokarna, Karnataka"
                  src={BUSINESS.mapsEmbed}
                  loading="lazy"
                  data-testid="contact-map"
                  className="aspect-[16/10] w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.1}>
              <form data-testid="contact-form" onSubmit={handleSubmit} className="min-w-0 rounded-2xl border border-appborder bg-surface p-4 sm:p-6 md:p-8">
                <h2 className="font-display text-3xl font-medium tracking-tight text-strong">
                  Plan Your Session
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Add any details you know. The form opens a draft in WhatsApp; nothing
                  is sent to the school until you tap Send there.
                </p>
                <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  <div>
                    <label htmlFor="cf-name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">Your Name (optional)</label>
                    <input id="cf-name" data-testid="form-name-input" type="text" autoComplete="name" maxLength={80} value={form.name} onChange={set("name")} placeholder="Full name" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="cf-experience" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">Interested Experience</label>
                    <select id="cf-experience" data-testid="form-experience-select" value={form.experience} onChange={set("experience")} className={inputClass}>
                      <option value="">Not sure yet</option>
                      {EXPERIENCES.map((exp) => (
                        <option key={exp.id} value={exp.name}>{exp.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cf-date" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">Preferred Date</label>
                    <input id="cf-date" data-testid="form-date-input" type="date" min={schoolDate()} value={form.date} onChange={set("date")} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="cf-participants" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">Number of Participants</label>
                    <input id="cf-participants" data-testid="form-participants-input" type="number" min="1" step="1" value={form.participants} onChange={set("participants")} placeholder="e.g. 2" className={inputClass} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cf-message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted">Message</label>
                    <textarea id="cf-message" data-testid="form-message-input" rows="4" maxLength={500} value={form.message} onChange={set("message")} placeholder="Anything we should know — experience level, questions, timings…" className={inputClass} />
                  </div>
                </div>
                {formError && <p role="alert" className="mt-4 text-sm font-semibold text-strong">{formError}</p>}
                <button
                  type="submit"
                  data-testid="form-submit-btn"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-4 text-sm sm:px-8 font-semibold text-white transition-colors duration-300 hover:bg-[var(--accent-deep)] sm:w-auto"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" /> Open WhatsApp draft
                </button>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  This is an enquiry, not a confirmed booking. If WhatsApp doesn’t open, call{" "}
                  <a className="font-semibold text-strong underline" href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
