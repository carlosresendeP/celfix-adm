import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitText";
import { EASE } from "@/lib/motion";
import { useSiteContent } from "@/site/SiteContentContext";
import { cn } from "@/utils/cn";
import { scrollToId } from "@/lib/useSmoothScroll";

export function Faq() {
  const { faq } = useSiteContent();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-paper py-16 sm:py-24">
      <div className="shell grid grid-cols-1 gap-11 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Badge>{faq.badge}</Badge>
          </Reveal>
          <SplitLines
            as="h2"
            text={faq.title}
            className="mt-5 font-display text-[31px] font-extrabold leading-[1.12] text-ink-900 sm:text-[40px]"
          />
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-[330px] text-[12.5px] leading-[1.9] text-ink-900/55">
              {faq.intro}
            </p>
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#contato");
              }}
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-ink-900 py-2 pl-5 pr-2 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-ink-700"
            >
              Falar com um técnico
              <span className="grid h-8 w-8 place-items-center rounded-full bg-lime-400 text-ink-900 transition-transform duration-300 group-hover:rotate-45">
                <Icon name="arrowUpRight" className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </a>
          </Reveal>
        </div>

        <Stagger selector="[data-faq]" stagger={0.07} className="flex flex-col gap-2.5">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                data-faq
                className={cn(
                  "overflow-hidden rounded-2xl border transition-colors duration-500",
                  isOpen
                    ? "border-transparent bg-white shadow-[0_26px_55px_-36px_rgba(12,25,23,0.55)]"
                    : "border-ink-900/10 hover:border-ink-900/28",
                )}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span
                      className={cn(
                        "font-display text-[14.5px] font-semibold transition-colors duration-300",
                        isOpen ? "text-ink-900" : "text-ink-900/75",
                      )}
                    >
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-500",
                        isOpen
                          ? "rotate-[135deg] bg-lime-400 text-ink-900"
                          : "bg-ink-900/6 text-ink-900/55",
                      )}
                    >
                      <Icon name="plus" className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 pr-10 text-[12.5px] leading-[1.9] text-ink-900/55">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
