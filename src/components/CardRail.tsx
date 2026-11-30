"use client";
import { useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** Horizontal, snap-scrolling row of cards with previous/next buttons. */
export default function CardRail({
  label,
  children,
  className = "",
  tone = "light",
}: {
  label: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  const track = useRef<HTMLUListElement>(null);
  const move = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(":scope > li");
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth * 0.8;
    el.scrollBy({
      left: dir * step,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };
  return (
    <div className={`card-rail card-rail--${tone} ${className}`}>
      <div className="card-rail-controls">
        <button type="button" aria-label={`Previous ${label}`} onClick={() => move(-1)}>
          <ArrowLeft size={18} />
        </button>
        <button type="button" aria-label={`Next ${label}`} onClick={() => move(1)}>
          <ArrowRight size={18} />
        </button>
      </div>
      <ul className="card-rail-track" ref={track} aria-label={label}>
        {children}
      </ul>
    </div>
  );
}
