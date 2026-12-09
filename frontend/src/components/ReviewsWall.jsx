import { ExternalLink, Star } from "lucide-react";
import MotionRail, { MotionRailControl, useMotionRail } from "@/components/MotionRail";
import { FEATURED_GOOGLE_REVIEWS, GOOGLE_REVIEWS_URL } from "@/site.config";

const ReviewsWall = () => {
  const [paused, setPaused] = useMotionRail();
  return (
    <section className="border-y border-appborder bg-app py-14 md:py-20" data-testid="reviews-section" aria-labelledby="surf-reviews-heading">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">What surfers say</p>
            <h2 id="surf-reviews-heading" className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-strong md:text-5xl">Straight from the Shore.</h2>
            <p className="mt-3 text-sm text-body">Selected five-star reviews from Google Maps.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" data-testid="read-all-reviews-google-btn" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-appborder bg-surface px-4 py-2 text-sm font-semibold text-strong hover:border-brand hover:text-brand">
              Read all reviews on Google <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <MotionRailControl paused={paused} onToggle={() => setPaused(!paused)} label="reviews" className="border-appborder bg-surface text-strong focus-visible:outline-brand" />
          </div>
        </div>
        <div className="mt-6 md:mt-8">
          <MotionRail
            paused={paused}
            variant="reviews"
            label="Selected Google reviews"
            items={FEATURED_GOOGLE_REVIEWS}
            renderItem={(review) => (
              <li key={review.name} className="review-card rounded-2xl border border-appborder bg-surface p-5 md:p-6">
                <figure className="flex h-full flex-col">
                  <div className="flex gap-1 text-brand" role="img" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />)}
                  </div>
                  <blockquote className="mb-4 mt-3 grow text-sm leading-relaxed text-body md:text-base">“{review.quote}”</blockquote>
                  <figcaption className="text-sm font-semibold text-strong">{review.name} <span className="font-normal text-muted">· Google review</span></figcaption>
                </figure>
              </li>
            )}
          />
        </div>
      </div>
    </section>
  );
};

export default ReviewsWall;
