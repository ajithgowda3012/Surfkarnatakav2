import { useId, useState } from "react";

export default function MotionRail({ items, renderItem, variant, label }) {
  const id = useId();
  const [mode, setMode] = useState("auto");
  const toggle = (event) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce && variant !== "editorial") return;
    const playing = mode === "play" || (mode === "auto" && !reduce);
    const next = playing ? "pause" : "play";
    if (next === "play") event.currentTarget.scrollLeft = 0;
    setMode(next);
  };

  return (
    <div
      className={`motion-rail motion-rail--${variant}`}
      data-paused={String(mode === "pause")}
      data-motion={mode}
      role="region"
      aria-label={label}
      aria-describedby={id}
      tabIndex={0}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          if (!event.repeat) toggle(event);
        }
      }}
    >
      <span className="sr-only" id={id}>
        {variant === "editorial"
          ? "Swipe to browse when still. Tap the strip or press Enter or Space to start or stop scrolling."
          : "Tap the strip or press Enter or Space to pause or resume motion."}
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
