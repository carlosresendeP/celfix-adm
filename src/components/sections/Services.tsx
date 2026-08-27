import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitText";
import { EASE } from "@/lib/motion";
import { useSiteContent } from "@/site/SiteContentContext";
import { scrollToId } from "@/lib/useSmoothScroll";

export function Services() {
  const { services } = useSiteContent();
  return (
    <section id="servicos" className="relative bg-cream py-16 sm:py-24">
      <div className="shell">
        <Reveal>
          <Badge>{services.badge}</Badge>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 items-end gap-7 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <SplitLines
            as="h2"
            text={services.title}
            className="font-display text-[31px] font-extrabold leading-[1.12] text-ink-900 sm:text-[40px]"
          />
          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-[390px] text-[12.5px] leading-[1.9] text-ink-900/55">
              {services.intro}
            </p>
            <div className="mt-5">
              <Button
                variant="lime"
                size="sm"
                href="#contato"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("#contato");
                }}
              >
                {services.cta}
              </Button>
            </div>
          </Reveal>
        </div>

        <Stagger
          selector="[data-card]"
          stagger={0.08}
          className="mt-11 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.items.map((s) => (
            <motion.article
              key={s.title}
              data-card
              data-cursor="hover"
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="group relative overflow-hidden rounded-[22px] bg-ink-900"
            >
              <div className="relative h-[260px] overflow-hidden sm:h-[285px]">
                <motion.img
                  variants={{ rest: { scale: 1 }, hover: { scale: 1.1 } }}
                  transition={{ duration: 1, ease: EASE }}
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/92 via-ink-950/15 to-transparent" />

                {/* tags */}
                <motion.div
                  variants={{
                    rest: { opacity: 0, y: -10 },
                    hover: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="absolute left-3 top-3 flex flex-wrap gap-1.5"
                >
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-ink-950/60 px-2.5 py-1 text-[10px] font-medium text-lime-300 ring-1 ring-inset ring-white/10 backdrop-blur-sm"
                    >
                      {t}
                    </span>
                  ))}
                </motion.div>
              </div>

              <div className="absolute inset-x-3 bottom-3 overflow-hidden rounded-2xl bg-ink-900/92 p-4 ring-1 ring-inset ring-white/8 backdrop-blur-md">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <motion.span
                      variants={{ rest: { rotate: 0 }, hover: { rotate: -14 } }}
                      transition={{ type: "spring", stiffness: 280, damping: 15 }}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime-400 text-ink-900"
                    >
                      <Icon name={s.icon as IconName} className="h-[18px] w-[18px]" />
                    </motion.span>
                    <div>
                      <h3 className="font-display text-[15px] font-bold leading-tight text-white">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-[10.5px] font-medium uppercase tracking-[0.09em] text-lime-400/85">
                        {s.price}
                      </p>
                    </div>
                  </div>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-lime-400 group-hover:text-ink-900">
                    <Icon name="arrowUpRight" className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </div>

                <motion.div
                  variants={{
                    rest: { height: 0, opacity: 0 },
                    hover: { height: "auto", opacity: 1 },
                  }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 text-[11.5px] leading-[1.75] text-white/50">
                    {s.text}
                  </p>
                </motion.div>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
