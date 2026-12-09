import { Backpack, Check, Waves } from "lucide-react";
import Seo from "@/components/Seo";
import HeroBackdrop from "@/components/HeroBackdrop";
import { WhatsAppButton } from "@/components/Buttons";
import { EXPERIENCES, TO_CARRY, WE_PROVIDE, formatLessonPrice, img } from "@/site.config";
import { trackEvent } from "@/lib/analytics";

const pricedLessons = EXPERIENCES.filter((experience) => experience.price != null);
const enquireOnly = EXPERIENCES.filter((experience) => experience.price == null);

function Price({ experience, compare = false }) {
  return (
    <div className={compare ? "flex min-w-0 flex-col" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5"}>
      <p className={compare ? "text-xl font-semibold leading-tight text-strong md:text-3xl" : "text-2xl font-semibold text-strong"}>
        {formatLessonPrice(experience.price)}
      </p>
      <p className="text-sm leading-snug text-muted">{experience.priceUnit}</p>
    </div>
  );
}

function LessonComparison() {
  return (
    <nav aria-labelledby="compare-lessons-title" className="bg-surface py-6 md:py-10">
      <div className="site-shell">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 md:mb-5">
          <h2 id="compare-lessons-title" className="font-display text-2xl font-semibold leading-tight text-strong md:text-4xl">
            Compare surf lessons
          </h2>
          <a href="#more-surf-options" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand underline underline-offset-4">
            Other options
          </a>
        </div>
        <ul className="grid gap-2.5 md:grid-cols-3 md:gap-4">
          {pricedLessons.map((experience) => (
            <li key={experience.id} className="min-w-0">
              <a
                href={`#${experience.id}`}
                data-testid={`jump-pill-${experience.id}`}
                onClick={() => trackEvent("lesson_jump", { id: experience.id })}
                className="group grid h-full min-h-[4.5rem] grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-center gap-2 rounded-xl border border-appborder bg-app px-3 py-2.5 transition-colors hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:px-4 md:grid-cols-1 md:gap-4 md:rounded-2xl md:p-5"
              >
                <div className="min-w-0">
                  <span className="block font-display text-[1.4rem] font-semibold leading-none text-strong md:text-3xl">{experience.name}</span>
                  <span className="mt-1 block text-sm font-medium leading-tight text-brand group-hover:underline">
                    View details<span className="sr-only"> for {experience.name}</span>
                  </span>
                </div>
                <Price experience={experience} compare />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function LessonCard({ experience }) {
  return (
    <article
      id={experience.id}
      tabIndex={-1}
      aria-labelledby={`lesson-title-${experience.id}`}
      data-testid={`lesson-section-${experience.id}`}
      className="grid scroll-mt-28 overflow-hidden rounded-2xl border border-appborder bg-surface md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    >
      <img
        src={img(experience.image, 1050)}
        srcSet={`${img(experience.image, 600)} 600w, ${img(experience.image, 1050)} 1050w`}
        sizes="(min-width: 768px) 40vw, 100vw"
        alt={experience.alt}
        loading="lazy"
        width="1050"
        height="700"
        className="aspect-[16/8] w-full object-cover md:aspect-auto md:h-full"
      />
      <div className="min-w-0 p-4 sm:p-5 md:p-7 lg:p-9">
        <p className="text-sm font-semibold text-brand">{experience.level}</p>
        <h3 id={`lesson-title-${experience.id}`} className="mt-1 font-display text-3xl font-semibold leading-tight text-strong md:text-5xl">
          {experience.name}
        </h3>
        <div className="mt-1"><Price experience={experience} /></div>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-body">{experience.description}</p>
        <p className="mt-4 font-semibold text-strong">What you’ll practise</p>
        <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-body">
          {experience.includes.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <WhatsAppButton
          experience={experience}
          label="Check availability on WhatsApp"
          source={`lessons_page_${experience.id}`}
          testId={`wa-enquire-${experience.id}`}
          className="mt-5 min-h-12 w-full text-center sm:w-auto"
        />
      </div>
    </article>
  );
}

function OtherOptions() {
  return (
    <section id="more-surf-options" tabIndex={-1} aria-labelledby="other-options-title" className="scroll-mt-28 border-y border-appborder bg-surface py-9 md:py-14">
      <div className="site-shell">
        <h2 id="other-options-title" className="font-display text-3xl font-semibold leading-tight text-strong md:text-5xl">More options by enquiry</h2>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-body">Ask us for availability, pricing, and session details for these options.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3 md:gap-4">
          {enquireOnly.map((experience) => (
            <article
              key={experience.id}
              id={experience.id}
              tabIndex={-1}
              data-testid={`lesson-section-${experience.id}`}
              aria-labelledby={`lesson-title-${experience.id}`}
              className="flex min-w-0 scroll-mt-28 flex-col rounded-2xl border border-appborder bg-app p-4 sm:p-5"
            >
              <p className="text-sm font-semibold leading-snug text-brand">{experience.level}</p>
              <h3 id={`lesson-title-${experience.id}`} className="mt-1 font-display text-2xl font-semibold leading-tight text-strong md:text-3xl">
                {experience.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{experience.description}</p>
              <WhatsAppButton
                experience={experience}
                label="Enquire on WhatsApp"
                source={`lessons_page_${experience.id}`}
                testId={`wa-enquire-${experience.id}`}
                tone="outline"
                className="mt-4 min-h-12 w-full text-center xl:w-fit"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EssentialsList({ icon: Icon, title, items }) {
  return (
    <div className="rounded-2xl border border-appborder bg-surface p-4 sm:p-6">
      <div className="flex items-center gap-2.5">
        <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-brand" />
        <h3 className="font-display text-2xl font-semibold leading-tight text-strong">{title}</h3>
      </div>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-body">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const Lessons = () => (
  <>
    <Seo page="/lessons" />
    <section className="photo-hero pb-7 pt-[6.75rem] sm:pb-10 sm:pt-32 md:pb-12 md:pt-36">
      <HeroBackdrop scene="lessons" />
      <div className="site-shell relative">
        <p className="text-xs font-bold uppercase tracking-[0.21em] text-gold sm:text-sm">Gokarna, Karnataka</p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.6rem,8.5vw,5rem)] font-semibold leading-[0.95] tracking-tight">
          Surf lessons in Gokarna
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
          Try your first surf lesson or build your skills with a 3-day or 5-day course.
        </p>
      </div>
    </section>

    <LessonComparison />

    <section aria-labelledby="lesson-details-title" className="py-9 md:py-14">
      <div className="site-shell">
        <h2 id="lesson-details-title" className="font-display text-3xl font-semibold leading-tight text-strong md:text-5xl">What each lesson covers</h2>
        <p className="mb-5 mt-2 max-w-xl text-base leading-relaxed text-body md:mb-7">
          Ask us on WhatsApp to confirm availability and the meeting point before booking.
        </p>
        <div className="grid gap-4 md:gap-6">
          {pricedLessons.map((experience) => <LessonCard key={experience.id} experience={experience} />)}
        </div>
      </div>
    </section>

    <OtherOptions />

    <section aria-labelledby="surf-essentials-title" className="py-9 md:py-14">
      <div className="site-shell">
        <h2 id="surf-essentials-title" className="font-display text-3xl font-semibold leading-tight text-strong md:text-5xl">Before you head out</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 md:mt-6 md:gap-4">
          <EssentialsList icon={Backpack} title="You bring" items={TO_CARRY} />
          <EssentialsList icon={Waves} title="We provide" items={WE_PROVIDE} />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">We’ll confirm what to bring for your lesson on WhatsApp.</p>
      </div>
    </section>
  </>
);

export default Lessons;
