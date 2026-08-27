import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap, isCoarsePointer, reducedMotion, EASE } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SplitLines } from "@/components/motion/SplitText";
import { Counter } from "@/components/motion/Counter";
import { scrollToId } from "@/lib/useSmoothScroll";
import { useSiteContent } from "@/site/SiteContentContext";
import { PhoneStage } from "./PhoneStage";

const AVATARS = [14950779, 9271168, 35490803].map(
  (id) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=120&h=120`,
);

export function Hero() {
  const { hero } = useSiteContent();
  const root = useRef<HTMLElement>(null);
  const art = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = root.current;
    const stage = art.current;
    if (!section || !stage || reducedMotion()) return;

    const ctx = gsap.context(() => {
      // depth parallax while scrolling out of the hero
      gsap.to(stage, {
        yPercent: 16,
        scale: 0.93,
        opacity: 0.85,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to("[data-hero-copy]", {
        y: -50,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      const front = stage.querySelector<HTMLElement>('[data-phone="front"]');
      const back = stage.querySelector<HTMLElement>('[data-phone="back"]');

      const intro = gsap.timeline({ delay: 0.15 });
      if (back) intro.from(back, { y: 36, duration: 1.05 });
      if (front) intro.from(front, { y: 44, duration: 1 }, 0.1);

      intro.add(() => {
        if (front) {
          gsap.to(front, {
            y: "+=12",
            duration: 3.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        }
        if (back) {
          gsap.to(back, {
            y: "+=8",
            duration: 4.2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-orb]").forEach((orb, i) => {
        gsap.to(orb, {
          x: i % 2 ? -46 : 52,
          y: i % 2 ? 36 : -30,
          duration: 10 + i * 2.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
    }, section);

    let onMove: ((e: MouseEvent) => void) | null = null;
    if (!isCoarsePointer()) {
      const rotX = gsap.quickTo(stage, "rotateX", {
        duration: 1.1,
        ease: "power3.out",
      });
      const rotY = gsap.quickTo(stage, "rotateY", {
        duration: 1.1,
        ease: "power3.out",
      });
      gsap.set(stage, { transformPerspective: 1100 });
      onMove = (e: MouseEvent) => {
        rotX((e.clientY / window.innerHeight - 0.5) * -8);
        rotY((e.clientX / window.innerWidth - 0.5) * 11);
      };
      window.addEventListener("mousemove", onMove, { passive: true });
    }

    return () => {
      if (onMove) window.removeEventListener("mousemove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="inicio"
      ref={root}
      className="noise relative isolate overflow-hidden bg-ink-850 pt-28 pb-20 sm:pt-32 lg:pb-28"
    >
      {/* backdrop */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(125%_95%_at_78%_8%,#204340_0%,#142825_42%,#0a1615_100%)]" />
        <div
          data-orb
          className="absolute -top-28 left-[6%] h-[420px] w-[420px] rounded-full bg-lime-400/12 blur-[120px]"
        />
        <div
          data-orb
          className="absolute -bottom-20 right-[4%] h-[460px] w-[460px] rounded-full bg-emerald-300/10 blur-[140px]"
        />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(80%_65%_at_50%_35%,black,transparent)]" />
      </div>

      <div className="shell grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-4">
        {/* copy */}
        <div data-hero-copy className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
            className="inline-flex items-center gap-2 rounded-lg bg-lime-400/12 px-3 py-1.5 text-[12.5px] font-medium text-lime-400 ring-1 ring-inset ring-lime-400/20"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime-400" />
            </span>
            {hero.badge}
          </motion.span>

          <SplitLines
            as="h1"
            immediate
            delay={0.42}
            text={hero.title}
            className="mt-5 font-display text-[42px] font-extrabold leading-[1.04] text-white sm:text-[54px] lg:text-[58px]"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.9 }}
            className="mt-5 max-w-[440px] text-[13.5px] leading-[1.85] text-white/55"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 1.02 }}
            className="mt-8 flex items-center gap-4"
          >
            <Button
              variant="lime"
              size="md"
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#contato");
              }}
            >
              {hero.cta}
            </Button>

            <button
              type="button"
              onClick={() => scrollToId("#processo")}
              aria-label="Ver como funciona o nosso processo"
              className="group relative grid h-11 w-11 place-items-center rounded-full bg-white text-ink-900 transition-transform duration-300 hover:scale-110"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-white/20 [animation-duration:2.8s]" />
              <Icon name="play" className="relative ml-0.5 h-3.5 w-3.5" />
            </button>
          </motion.div>

          {/* proof */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 1.15 }}
            className="mt-11 flex flex-wrap items-end gap-x-12 gap-y-8"
          >
            <div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5 text-lime-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" className="h-3.5 w-3.5" />
                  ))}
                </div>
                <span className="text-[11.5px] text-white/45">
                  ({hero.rating.toFixed(1).replace(".", ",")}/5)
                </span>
              </div>
              <div className="mt-2.5 flex items-end gap-3">
                <span className="font-display text-[32px] font-bold leading-none text-white">
                  <Counter value={hero.rating} decimals={1} />
                </span>
                <p className="whitespace-pre-line text-[11.5px] leading-[1.6] text-white/45">
                  {hero.ratingCaption}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[11.5px] text-white/55">
                Nosso time atende você:
              </p>
              <div className="mt-2.5 flex items-center">
                {AVATARS.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    loading="lazy"
                    style={{ zIndex: AVATARS.length - i }}
                    className="-ml-2.5 h-9 w-9 rounded-full object-cover ring-2 ring-ink-850 transition-transform duration-300 first:ml-0 hover:z-10 hover:-translate-y-1.5 hover:scale-110"
                  />
                ))}
                <a
                  href="#contato"
                  aria-label="Conheça o time completo"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId("#contato");
                  }}
                  className="-ml-2.5 grid h-9 w-9 place-items-center rounded-full bg-lime-400 text-ink-900 ring-2 ring-ink-850 transition-transform duration-500 hover:rotate-90"
                >
                  <Icon name="plus" className="h-4 w-4" strokeWidth={2.2} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* device stage */}
        <div className="relative">
          <div
            ref={art}
            className="relative mx-auto w-full max-w-[580px] will-change-transform [perspective:1100px]"
          >
            <PhoneStage />
          </div>

          {/* floating note */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.25 }}
            className="absolute left-0 top-2 z-20 hidden max-w-[215px] items-start gap-2.5 lg:flex"
          >
            <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-lime-400 text-ink-900">
              <Icon name="checkLine" className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
            <p className="text-[11.5px] leading-[1.7] text-white/65">
              {hero.note}
            </p>
          </motion.div>

          {/* live status chip */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.45 }}
            whileHover={{ y: -4 }}
            className="absolute left-0 bottom-16 hidden items-center gap-2.5 rounded-2xl bg-white/8 px-4 py-3 ring-1 ring-inset ring-white/12 backdrop-blur-md xl:flex"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-lime-400 text-ink-900">
              <Icon name="clock" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] text-white/45">Reparo médio</p>
              <p className="font-display text-[14px] font-semibold text-white">
                {hero.avgTime}
              </p>
            </div>
          </motion.div>

          {/* experience card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 1.35 }}
            whileHover={{ y: -6, rotate: -2 }}
            className="absolute -bottom-8 right-2 z-20 rounded-2xl bg-lime-400 px-7 py-4 text-center shadow-[0_24px_60px_-18px_rgba(200,241,105,0.45)] sm:right-8 lg:bottom-2"
          >
            <span className="block font-display text-[28px] font-bold leading-none text-ink-900">
              <Counter value={hero.experience} />+
            </span>
            <span className="mt-1 block text-[11px] font-medium text-ink-900/70">
              {hero.experienceLabel}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
