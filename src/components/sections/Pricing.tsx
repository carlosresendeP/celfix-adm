import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { SplitLines, SplitWords } from "@/components/motion/SplitText";
import { useSiteContent } from "@/site/SiteContentContext";
import { cn } from "@/utils/cn";
import { scrollToId } from "@/lib/useSmoothScroll";

export function Pricing() {
  const { pricing } = useSiteContent();
  return (
    <section className="relative overflow-hidden bg-paper py-16 sm:py-24">
      {/* parallax decor */}
      <Parallax
        amount={70}
        className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-lime-400/20 blur-[90px]"
      >
        <span className="sr-only" />
      </Parallax>
      <Parallax
        amount={-90}
        className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-emerald-300/15 blur-[100px]"
      >
        <span className="sr-only" />
      </Parallax>

      <div className="shell relative">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Badge>{pricing.badge}</Badge>
          </Reveal>
          <SplitLines
            as="h2"
            text={pricing.title}
            className="mt-5 font-display text-[31px] font-extrabold leading-[1.12] text-ink-900 sm:text-[40px]"
          />
          <SplitWords
            delay={0.15}
            text={pricing.intro}
            className="mt-4 max-w-[460px] text-[12.5px] leading-[1.9] text-ink-900/55"
          />
        </div>

        <Stagger
          selector="[data-plan]"
          stagger={0.1}
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {pricing.plans.map((plan) => (
            <motion.article
              key={plan.name}
              data-plan
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-[24px] p-7 transition-shadow duration-500",
                plan.featured
                  ? "bg-ink-900 text-white shadow-[0_35px_70px_-40px_rgba(12,25,23,0.9)]"
                  : "border border-ink-900/10 bg-white text-ink-900 hover:shadow-[0_30px_60px_-40px_rgba(12,25,23,0.6)]",
              )}
            >
              {plan.featured && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime-400/15 opacity-70 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="absolute right-5 top-6 rounded-full bg-lime-400 px-3 py-1 text-[10.5px] font-semibold text-ink-900">
                    Mais escolhido
                  </span>
                </>
              )}

              <h3
                className={cn(
                  "font-display text-[17px] font-bold",
                  plan.featured ? "text-white" : "text-ink-900",
                )}
              >
                {plan.name}
              </h3>
              <p
                className={cn(
                  "mt-1 text-[11.5px]",
                  plan.featured ? "text-white/45" : "text-ink-900/45",
                )}
              >
                {plan.tagline}
              </p>

              <p className="mt-6 flex items-end gap-1">
                <span
                  className={cn(
                    "text-[13px] font-medium",
                    plan.featured ? "text-white/50" : "text-ink-900/45",
                  )}
                >
                  R$
                </span>
                <span
                  className={cn(
                    "font-display text-[42px] font-extrabold leading-none",
                    plan.featured ? "text-lime-400" : "text-ink-900",
                  )}
                >
                  {plan.price}
                </span>
              </p>

              <ul className="mt-7 flex flex-1 flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span
                      className={cn(
                        "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full",
                        plan.featured
                          ? "bg-lime-400 text-ink-900"
                          : "bg-lime-400/25 text-ink-900",
                      )}
                    >
                      <Icon name="checkLine" className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    <span
                      className={cn(
                        "text-[12.3px] leading-[1.6]",
                        plan.featured ? "text-white/65" : "text-ink-900/60",
                      )}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  variant={plan.featured ? "lime" : "dark"}
                  size="sm"
                  href="#contato"
                  magnetic={false}
                  className="w-full justify-between"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId("#contato");
                  }}
                >
                  Solicitar este plano
                </Button>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
