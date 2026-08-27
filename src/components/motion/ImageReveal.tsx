import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "@/lib/motion";
import { cn } from "@/utils/cn";

type Props = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Direction the covering curtain slides away to. */
  from?: "right" | "left" | "bottom";
  parallax?: number;
  coverClass?: string;
};

/**
 * Curtain wipe + scale-down image entrance, with optional scrub parallax
 * on the inner image for depth.
 */
export function ImageReveal({
  src,
  alt,
  className,
  imgClassName,
  from = "right",
  parallax = 8,
  coverClass = "bg-paper",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const img = el.querySelector("img");
    const cover = el.querySelector("[data-cover]");
    if (reducedMotion()) {
      gsap.set(cover, { autoAlpha: 0 });
      gsap.set(img, { scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const axis = from === "bottom" ? "scaleY" : "scaleX";
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 84%", once: true } })
        .fromTo(
          cover,
          { [axis]: 1 },
          { [axis]: 0, duration: 1.15, ease: "power4.inOut" },
        )
        .fromTo(img, { scale: 1.32 }, { scale: 1, duration: 1.5, ease: "power3.out" }, 0.12);

      if (parallax) {
        gsap.fromTo(
          img,
          { yPercent: parallax * -0.5 },
          {
            yPercent: parallax * 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.55,
            },
          },
        );
      }
    }, el);
    return () => ctx.revert();
  }, [from, parallax]);

  const origin =
    from === "right" ? "origin-right" : from === "left" ? "origin-left" : "origin-bottom";

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn("h-full w-full scale-[1.32] object-cover", imgClassName)}
      />
      <span
        data-cover
        aria-hidden="true"
        className={cn("absolute inset-0 z-10", origin, coverClass)}
      />
    </div>
  );
}
