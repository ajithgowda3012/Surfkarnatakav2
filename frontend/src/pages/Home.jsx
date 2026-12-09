import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Waves, ChevronDown } from "lucide-react";
import Seo from "@/components/Seo";
import Reveal from "@/components/Reveal";
import ReviewsWall from "@/components/ReviewsWall";
import MotionRail from "@/components/MotionRail";
import { WhatsAppButton, LinkButton } from "@/components/Buttons";
import { useTheme } from "@/context/ThemeContext";
import {
  BUSINESS,
  EXPERIENCES,
  LEARNING_JOURNEY,
  MARQUEE_ITEMS,
  IMAGES,
  formatLessonPrice,
  img,
} from "@/site.config";
import { trackEvent } from "@/lib/analytics";

const Hero = () => {
  const ref = useRef(null);
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const reduceMotion = useReducedMotion();
  const dark = theme === "dark";
  const heroSrc = dark ? IMAGES.heroDark : IMAGES.hero;

  return (
    <section ref={ref} className="noise relative flex min-h-[min(72svh,36rem)] md:min-h-[min(90svh,45rem)] items-end overflow-hidden bg-[var(--accent)]">
      <motion.div style={reduceMotion ? undefined : { y, scale }} className="absolute inset-0">
        <img
          key={heroSrc}
          src={img(heroSrc, 1600)}
          srcSet={`${img(heroSrc, 640)} 640w, ${img(heroSrc, 900)} 900w, ${img(heroSrc, 1600)} 1600w, ${img(heroSrc, 2200)} 2200w`}
          sizes="100vw"
          alt={dark ? "Surfer riding a wave at sunset" : "Surfer riding a golden morning wave"}
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/50 to-transparent" aria-hidden="true" />
      <div className="site-shell relative pb-9 pt-24 sm:pb-12 sm:pt-28 md:pb-20 md:pt-40">
        <p className="mb-3 max-w-[28ch] text-xs font-bold uppercase tracking-[0.17em] md:max-w-none md:tracking-[0.23em] text-amber-200 md:text-sm">
          Beginner-friendly surf lessons in Gokarna
        </p>
        <h1 className="site-hero-title font-display font-semibold text-white">
          <span className="block">Find Your Wave.</span>
          <span className="block">Discover Your</span>
          <span className="block">Freedom.</span>
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-7 md:gap-3">
          <WhatsAppButton
            label="Check availability on WhatsApp"
            source="hero"
            tone="light"
            testId="hero-book-session-btn"
          />
          <LinkButton
            to="/lessons"
            label="Compare lessons"
            tone="outlineLight"
            testId="hero-compare-lessons"
          />
        </div>
      </div>
    </section>
  );
};

const EditorialMarquee = () => (
    <div className="editorial-band border-y border-[var(--accent)]/10 bg-[var(--secondary)]" data-testid="editorial-marquee">
      <MotionRail
        variant="editorial"
        label="SurfKarnataka highlights"
        items={MARQUEE_ITEMS}
        renderItem={(item) => (
          <li key={item} className="motion-rail__editorial-item font-display text-2xl italic text-[#2a1a0e] md:text-3xl">
            {item}<Waves className="h-5 w-5 shrink-0" aria-hidden="true" />
          </li>
        )}
      />
    </div>
 );

const Intro = () => (
  <section className="relative overflow-hidden site-section">
    <div className="site-shell grid items-center gap-7 md:grid-cols-12 md:gap-12">
      <div className="md:col-span-7">
        <Reveal><p className="eyebrow">Welcome to SurfKarnataka</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-3 font-display text-[2rem] sm:text-4xl font-medium leading-tight tracking-tight text-strong md:text-5xl">
            Your Surfing Journey Starts Here.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-body md:text-lg">
            A surf school on the shores of Gokarna — a quiet coastal town where the Arabian
            Sea rolls in slow and steady. Whether you've never stood on a board or you're
            chasing cleaner rides, we teach you to read the ocean, move with it and build the
            confidence to catch your own waves — an instructor beside you, at your pace.
          </p>
        </Reveal>
      </div>
      <div className="md:col-span-5">
        <Reveal delay={0.2} className="relative">
          <div className="group overflow-hidden rounded-2xl border border-appborder">
            <img
              src={img(IMAGES.introSide, 1000)}
              alt="Surf lesson on the beach in warm light"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

// Compact pill-list: one experience expanded at a time, click to switch.
const Experiences = () => {
  const [openId, setOpenId] = useState(EXPERIENCES[0].id);
  return (
    <section className="bg-surface site-section">
      <div className="site-shell">
        <Reveal><p className="eyebrow">Surfing Experiences</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-3 max-w-xl font-display text-[2rem] sm:text-4xl font-medium leading-tight tracking-tight text-strong md:text-5xl">
            Choose How You Want to Surf.
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          {EXPERIENCES.map((exp, i) => {
            const open = openId === exp.id;
            return (
              <Reveal key={exp.id} delay={0.05 * i}>
                <div
                  data-testid={`exp-pill-${exp.id}`}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    open ? "border-brand bg-app" : "border-appborder bg-surface"
                  }`}
                >
                  <button
                    type="button"
                    data-testid={`exp-pill-btn-${exp.id}`}
                    aria-expanded={open}
                    onClick={() => {
                      setOpenId(open ? "" : exp.id);
                      trackEvent("experience_pill_toggle", { experience: exp.name });
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-full px-4 py-4 text-left md:px-8"
                  >
                    <span className="flex items-center gap-4">
                      <span className={`font-display text-xl italic ${open ? "text-brand" : "text-muted"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={`font-display text-2xl font-medium tracking-tight md:text-3xl ${open ? "text-strong" : "text-body"}`}>
                        {exp.name}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? "rotate-180 text-brand" : "text-muted"}`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-5 px-4 pb-5 pt-2 md:grid-cols-2 md:px-8 md:pb-8">
                          <div className="overflow-hidden rounded-xl">
                            <img
                              src={img(exp.image, 900)}
                              alt={exp.alt}
                              loading="lazy"
                              className="aspect-[4/3] w-full object-cover"
                            />
                          </div>
                          <div className="flex flex-col">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">{exp.level}</p>
                            {exp.price != null && (
                              <p className="mt-3 text-sm font-medium text-strong">
                                {formatLessonPrice(exp.price)} {exp.priceUnit}
                              </p>
                            )}
                            <p className="mt-3 flex-1 text-base leading-relaxed text-body">{exp.description}</p>
                            <div className="mt-6 flex flex-wrap items-center gap-3">
                              <WhatsAppButton
                                experience={exp}
                                label="Enquire on WhatsApp"
                                source={`home_pill_${exp.id}`}
                                testId={`wa-book-${exp.id}`}
                                className="px-6 py-3"
                              />
                              <Link
                                to={`/lessons#${exp.id}`}
                                data-testid={`learn-more-${exp.id}`}
                                className="inline-flex items-center gap-1.5 rounded-full border border-appborder px-5 py-3 text-sm font-semibold text-strong transition-colors duration-300 hover:border-brand hover:text-brand"
                              >
                                Full details <ArrowUpRight className="h-4 w-4" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8">
            <Link
              to="/lessons"
              data-testid="experiences-view-all-link"
              className="group inline-flex items-center gap-2 border-b border-[var(--accent)] pb-1 text-sm font-semibold uppercase tracking-[0.2em] text-strong transition-colors duration-300 hover:border-brand hover:text-brand"
            >
              All Surf Lessons
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const Journey = () => (
  <section className="site-section">
    <div className="site-shell">
      <Reveal><p className="eyebrow">How You'll Learn</p></Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-3 max-w-2xl font-display text-[2rem] sm:text-4xl font-medium leading-tight tracking-tight text-strong md:text-5xl">
          From the Sand to Your First Ride.
        </h2>
      </Reveal>
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5 lg:gap-5">
        {LEARNING_JOURNEY.map((step, i) => (
          <Reveal key={step.title} delay={0.06 * i} className="h-full">
            <div data-testid={`journey-step-${i + 1}`} className="journey-photo-card flex h-full flex-col rounded-2xl border border-appborder p-4 md:p-5 transition-colors duration-300 hover:border-brand">
              <img className="journey-photo-card__image" src={`/assets/scenes/journey-${i + 1}.webp`} alt="" width="520" height="455" loading="lazy" decoding="async" />
              <span className="relative font-display text-4xl italic text-[#ffbf86]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="relative mt-4 font-display text-xl font-medium leading-snug tracking-tight text-[#fff8ee]">{step.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-[#f5e4d5]">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const Reviews = () => <ReviewsWall />;

const Home = () => (
  <>
    <Seo page="/" />
    <Hero />
    <EditorialMarquee />
    <Intro />
    <Experiences />
    <Journey />
    <Reviews />
  </>
);

export default Home;
