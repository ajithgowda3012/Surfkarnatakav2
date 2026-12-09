import { useState } from "react";
import { Pause, Play } from "lucide-react";

export const useMotionRail = () => useState(false);

export function MotionRailControl({ paused, onToggle, label, className = "" }) {
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      className={`motion-rail__control inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border px-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
      aria-label={`${paused ? "Resume" : "Pause"} ${label}`}
      onClick={onToggle}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span>{paused ? "Play" : "Pause"}</span>
    </button>
  );
}

export default function MotionRail({ paused, items, renderItem, variant, label }) {
  return (
    <div
      className={`motion-rail motion-rail--${variant}`}
      data-paused={String(paused)}
      role="region"
      aria-label={label}
      tabIndex={variant === "reviews" ? 0 : undefined}
    >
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
