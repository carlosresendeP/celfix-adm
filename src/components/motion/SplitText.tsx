import { useEffect, useRef, type ElementType } from "react";
import { gsap, reducedMotion } from "@/lib/motion";

type LinesProps = {
  text: string;
  className?: string;
  as?: ElementType;
  delay?: number;
  immediate?: boolean;
  stagger?: number;
  /** Optional word rendered in the accent colour, matched case-sensitively. */
  accent?: string;
};

/**
 * Masked, line-by-line headline reveal.
 * Lines are declared with "\n" in the text prop.
 */
export function SplitLines({
  text,
  className,
  as: Tag = "h2",
  delay = 0,
  immediate = false,
  stagger = 0.085,
  accent,
}: LinesProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const inner = el.querySelectorAll<HTMLElement>("[data-line-inner]");
    if (reducedMotion()) {
      gsap.set(inner, { yPercent: 0, opacity: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          delay,
          stagger,
          ease: "power4.out",
          ...(immediate
            ? {}
            : { scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay, immediate, stagger, text]);

  const render = (line: string) => {
    if (!accent || !line.includes(accent)) return line;
    const [before, ...rest] = line.split(accent);
    return (
      <>
        {before}
        <span className="text-lime-400">{accent}</span>
        {rest.join(accent)}
      </>
    );
  };

  return (
    <Tag ref={ref} className={className}>
      {text.split("\n").map((line, i) => (
        <span key={i} className="line-mask">
          <span data-line-inner className="block will-change-transform">
            {render(line)}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** Word-by-word fade used for longer paragraphs. */
export function SplitWords({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    if (reducedMotion()) {
      gsap.set(words, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.12, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay,
          stagger: 0.022,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay, text]);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-word className="inline-block will-change-transform">
          {w}&nbsp;
        </span>
      ))}
    </p>
  );
}
