import { motion } from "framer-motion";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";
import { useSiteContent } from "@/site/SiteContentContext";
import { scrollToId } from "@/lib/useSmoothScroll";

export function Highlights() {
  const { highlights } = useSiteContent();
  return (
    <section aria-label="Principais serviços" className="relative z-20 bg-paper pt-10 sm:pt-12">
      <div className="shell grid grid-cols-1 gap-3.5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2.45fr)]">
        {/* how it works card */}
        <Reveal
          y={34}
          className="group relative isolate overflow-hidden rounded-[22px] bg-ink-900"
        >
          <img
            src={highlights.howImage}
            alt="Técnico reparando um smartphone sob microscópio"
            loading="lazy"
            className="h-[240px] w-full object-cover opacity-75 transition-all duration-[1.3s] ease-out group-hover:scale-[1.12] group-hover:opacity-100 lg:h-full lg:min-h-[236px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className="font-display text-[17px] font-bold text-white">
              {highlights.howTitle}
            </h3>
            <a
              href="#processo"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#processo");
              }}
              className="mt-2.5 inline-flex items-center gap-2 text-[11.5px] font-medium text-lime-400"
            >
              {highlights.howCta}
              <span className="grid h-5 w-5 place-items-center rounded-full bg-lime-400 text-ink-900 transition-transform duration-300 group-hover:translate-x-1.5">
                <Icon name="arrow" className="h-2.5 w-2.5" strokeWidth={2.6} />
              </span>
            </a>
          </div>
        </Reveal>

        {/* three services panel */}
        <Reveal
          delay={0.1}
          y={34}
          className="grid grid-cols-1 overflow-hidden rounded-[22px] bg-ink-900 sm:grid-cols-3"
        >
          {highlights.items.map((item, i) => (
            <motion.article
              key={item.title}
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="group relative px-6 py-7 transition-colors duration-500 hover:bg-ink-700/50"
            >
              {i > 0 && (
                <span className="absolute inset-y-6 left-0 hidden w-px bg-white/8 sm:block" />
              )}
              <motion.span
                variants={{ rest: { rotate: 0, scale: 1 }, hover: { rotate: -12, scale: 1.1 } }}
                transition={{ type: "spring", stiffness: 320, damping: 17 }}
                className="grid h-10 w-10 place-items-center rounded-full bg-lime-400 text-ink-900"
              >
                <Icon name={item.icon as IconName} className="h-[18px] w-[18px]" />
              </motion.span>

              <h3 className="mt-4 whitespace-pre-line font-display text-[15.5px] font-bold leading-[1.25] text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[11.8px] leading-[1.8] text-white/42">
                {item.text}
              </p>

              <motion.span
                variants={{ rest: { opacity: 0, y: 6 }, hover: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.35, ease: EASE }}
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-lime-400"
              >
                Ver detalhes
                <Icon name="arrowUpRight" className="h-3 w-3" strokeWidth={2.2} />
              </motion.span>
            </motion.article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
