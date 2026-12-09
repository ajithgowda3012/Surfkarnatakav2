// The heading and description carry the meaning; the photographs are illustrative.
export default function HeroBackdrop({ scene }) {
  return (
    <div className={`hero-backdrop hero-backdrop--${scene}`} aria-hidden="true">
      <img
        src={`/assets/scenes/${scene}-1440.webp`}
        srcSet={`/assets/scenes/${scene}-768.webp 768w, /assets/scenes/${scene}-1440.webp 1440w`}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        width="1440"
        height="960"
      />
    </div>
  );
}
