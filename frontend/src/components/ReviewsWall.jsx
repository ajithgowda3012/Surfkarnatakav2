import { ExternalLink } from "lucide-react";
import { GOOGLE_REVIEWS_URL } from "@/site.config";

const ReviewsWall = () => (
  <section className="border-y border-appborder bg-app py-14 md:py-20" data-testid="reviews-section">
    <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 md:flex-row md:items-end md:justify-between md:px-10">
      <div>
        <p className="eyebrow">What surfers say</p>
        <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-strong md:text-5xl">
          Straight from the Shore.
        </h2>
        <p className="mt-3 text-sm text-body">Read about other surfers’ experiences on Google Maps.</p>
      </div>
      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="read-all-reviews-google-btn"
        className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-appborder bg-surface px-6 py-3 text-sm font-semibold text-strong transition-colors hover:border-brand hover:text-brand"
      >
        Read all reviews on Google <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  </section>
);

export default ReviewsWall;
