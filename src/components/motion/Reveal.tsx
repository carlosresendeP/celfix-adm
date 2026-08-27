import {
  useEffect,
  useRef,
  type ElementType,
  type ReactNode,
} from "react";
import { gsap, reducedMotion } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
  as?: ElementType;
  start?: string;
};

/** Fade + translate as the element enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  x = 0,
  scale = 1,
  duration = 0.95,
  as: Tag = "div",
  start = "top 88%",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) {
      gsap.set(el, { opacity: 1, y: 0, x: 0, scale: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y, x, scale },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start, once: true },
        },
      );
    });
    return () => ctx.revert();
  }, [delay, duration, x, y, scale, start]);

  return (
    <Tag ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </Tag>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  selector?: string;
  stagger?: number;
  y?: number;
  delay?: number;
  as?: ElementType;
};

/** Staggered entrance for a group of children matched by selector. */
export function Stagger({
  children,
  className,
  selector = ":scope > *",
  stagger = 0.1,
  y = 32,
  delay = 0,
  as: Tag = "div",
}: StaggerProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll(selector));
    if (!items.length) return;
    if (reducedMotion()) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          stagger,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [selector, stagger, y, delay]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
