import { useId, useState } from "react";

export default function MotionRail({ items, renderItem, variant, label }) {
  const id = useId();
  const [paused, setPaused] = useState(false);
  const toggle = () => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused((value) => !value);
    }
  };

  return (
    <div
      className={`motion-rail motion-rail--${variant}`}
      data-paused={String(paused)}
      role="region"
      aria-label={label}
      aria-describedby={id}
      tabIndex={0}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          if (!event.repeat) toggle();
        }
      }}
    >
      <span className="sr-only" id={id}>
        Tap the strip, or press Enter or Space when focused, to pause or resume motion.
      </span>
      <div className="motion-rail__track">
        {[0, 1, 2, 3].map((copy) => (
          <ul
            key={copy}
            className="motion-rail__group"
            aria-hidden={copy > 0 ? true : undefined}
            data-copy={copy > 0 ? "true" : undefined}
          >
            {items.map((item) => renderItem(item))}
          </ul>
        ))}
      </div>
    </div>
  );
}
