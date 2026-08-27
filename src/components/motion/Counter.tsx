import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "@/lib/motion";

export function Counter({
  value,
  className,
  decimals = 0,
  duration = 1.9,
}: {
  value: number;
  className?: string;
  decimals?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (n: number) =>
      n.toLocaleString("pt-BR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });

    if (reducedMotion()) {
      el.textContent = fmt(value);
      return;
    }

    el.textContent = fmt(0);
    const obj = { n: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        n: value,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = fmt(obj.n);
        },
        scrollTrigger: { trigger: el, start: "top 94%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [value, decimals, duration]);

  return <span ref={ref} className={className} />;
}
