import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, reducedMotion } from "./motion";

let lenis: Lenis | null = null;

/** Programmatic, Lenis-aware anchor scrolling. */
export function scrollToId(id: string) {
  const el = document.querySelector<HTMLElement>(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -84, duration: 1.3 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  const value = locked ? "hidden" : "";
  document.body.style.overflow = value;
  document.documentElement.style.overflow = value;
}

export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return;

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.7,
      wheelMultiplier: 1,
    });
    lenis = instance;

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);
}
