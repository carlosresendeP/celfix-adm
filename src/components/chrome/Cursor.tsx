import { useEffect, useRef, useState } from "react";
import { gsap, isCoarsePointer, reducedMotion } from "@/lib/motion";

/**
 * Lightweight follower cursor. Grows over interactive elements and
 * disappears entirely for touch devices / reduced-motion users.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (isCoarsePointer() || reducedMotion()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const d = dot.current;
    const r = ring.current;
    if (!d || !r) return;

    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3.out" });

    const move = (e: MouseEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement)?.closest(
        "a, button, input, textarea, [data-cursor='hover']",
      );
      gsap.to(r, {
        scale: t ? 1.9 : 1,
        borderColor: t ? "rgba(200,241,105,0.9)" : "rgba(200,241,105,0.35)",
        backgroundColor: t ? "rgba(200,241,105,0.12)" : "rgba(200,241,105,0)",
        duration: 0.35,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[130] hidden lg:block">
      <div
        ref={ring}
        className="absolute -left-4 -top-4 h-8 w-8 rounded-full border border-lime-400/35"
      />
      <div
        ref={dot}
        className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-lime-400"
      />
    </div>
  );
}
