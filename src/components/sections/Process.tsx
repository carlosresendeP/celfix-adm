import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "@/lib/motion";
import { Badge } from "@/components/ui/Badge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitText";
import { useSiteContent } from "@/site/SiteContentContext";

export function Process() {
  const { process: proc, colors } = useSiteContent();
  const limeColor = colors.find((c) => c.key === "lime-400")?.value || "#c8f169";
  const inkColor = colors.find((c) => c.key === "ink-900")?.value || "#0c1917";
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 74%",
            end: "bottom 62%",
            scrub: 0.5,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
        gsap.to(step.querySelector("[data-dot]"), {
          backgroundColor: limeColor,
          color: inkColor,
          borderColor: "transparent",
          duration: 0.45,
          scrollTrigger: { trigger: step, start: "top 72%", once: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, [limeColor, inkColor]);

  return (
    <section
      id="processo"
      className="noise relative overflow-hidden bg-ink-900 py-16 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_65%_at_18%_0%,rgba(200,241,105,0.08),transparent_62%)]"
      />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="shell relative">
        <div className="grid grid-cols-1 items-end gap-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div>
            <Reveal>
              <Badge tone="dark">{proc.badge}</Badge>
            </Reveal>
            <SplitLines
              as="h2"
              text={proc.title}
              className="mt-5 font-display text-[31px] font-extrabold leading-[1.12] sm:text-[40px]"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[380px] text-[12.5px] leading-[1.9] text-white/45 lg:pb-3">
              {proc.intro}
            </p>
          </Reveal>
        </div>

        <div ref={root} className="relative mt-16">
          <span className="absolute left-0 right-0 top-[23px] hidden h-px bg-white/10 lg:block" />
          <span
            data-line
            className="absolute left-0 right-0 top-[23px] hidden h-px origin-left bg-lime-400 lg:block"
          />

          <Stagger
            selector="[data-step]"
            className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          >
            {proc.steps.map((s) => (
              <div key={s.n} data-step className="group relative">
                <div className="flex items-center gap-4">
                  <span
                    data-dot
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/10 bg-ink-800 text-lime-400 transition-transform duration-500 group-hover:scale-110"
                  >
                    <Icon name={s.icon as IconName} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-[13px] font-bold tracking-[0.18em] text-white/25 transition-colors duration-500 group-hover:text-lime-400">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[16.5px] font-bold">{s.title}</h3>
                <p className="mt-2.5 max-w-[255px] text-[12px] leading-[1.85] text-white/45">
                  {s.text}
                </p>
              </div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
