import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitText";
import { EASE } from "@/lib/motion";
import { useSiteContent } from "@/site/SiteContentContext";
import { cn } from "@/utils/cn";

export function Testimonials() {
  const { testimonials } = useSiteContent();
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      setPerView(w < 640 ? 1 : w < 1024 ? 2 : 3);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const max = Math.max(0, testimonials.items.length - perView);

  useEffect(() => setIndex((i) => Math.min(i, max)), [max]);

  const step = useCallback(
    (dir: 1 | -1) =>
      setIndex((i) => {
        const next = i + dir;
        if (next < 0) return max;
        if (next > max) return 0;
        return next;
      }),
    [max],
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => step(1), 5400);
    return () => clearInterval(t);
  }, [paused, step]);

  return (
    <section className="relative bg-cream py-16 sm:py-24">
      <div className="shell">
        <div className="grid grid-cols-1 items-end gap-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div>
            <Reveal>
              <Badge>{testimonials.badge}</Badge>
            </Reveal>
            <SplitLines
              as="h2"
              text={testimonials.title}
              className="mt-5 font-display text-[31px] font-extrabold leading-[1.12] text-ink-900 sm:text-[40px]"
            />
          </div>

          <Reveal delay={0.1} className="flex items-center gap-3 lg:justify-end lg:pb-2">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => step(dir)}
                aria-label={dir === -1 ? "Depoimento anterior" : "Próximo depoimento"}
                className="grid h-11 w-11 place-items-center rounded-full border border-ink-900/12 text-ink-900 transition-all duration-300 hover:border-transparent hover:bg-lime-400 hover:shadow-[0_12px_28px_-12px_rgba(182,230,79,1)] active:scale-95"
              >
                <Icon
                  name="arrow"
                  className={cn("h-4 w-4", dir === -1 && "rotate-180")}
                  strokeWidth={1.9}
                />
              </button>
            ))}
          </Reveal>
        </div>

        <div
          className="mt-11 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <motion.ul
            className="flex list-none"
            style={{ width: `${(testimonials.items.length * 100) / perView}%` }}
            animate={{ x: `-${(index * 100) / testimonials.items.length}%` }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            {testimonials.items.map((t) => (
              <li
                key={t.name}
                className="shrink-0 px-2"
                style={{ width: `${100 / testimonials.items.length}%` }}
              >
                <figure className="group flex h-full flex-col justify-between rounded-[22px] border border-ink-900/8 bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_30px_60px_-32px_rgba(12,25,23,0.45)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5 text-lime-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Icon key={i} name="star" className="h-3.5 w-3.5" />
                        ))}
                      </div>
                      <Icon
                        name="quote"
                        className="h-6 w-6 text-ink-900/10 transition-colors duration-500 group-hover:text-lime-400"
                      />
                    </div>
                    <blockquote className="mt-5 text-[12.8px] leading-[1.9] text-ink-900/62">
                      “{t.text}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-7 flex items-center gap-3 border-t border-ink-900/8 pt-5">
                    <img
                      src={t.avatar}
                      alt=""
                      loading="lazy"
                      className="h-10 w-10 rounded-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                    />
                    <div>
                      <p className="font-display text-[13.5px] font-bold text-ink-900">
                        {t.name}
                      </p>
                      <p className="text-[11px] text-ink-900/45">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: max + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ir para o grupo ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                i === index ? "w-8 bg-lime-500" : "w-1.5 bg-ink-900/15 hover:bg-ink-900/35",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
