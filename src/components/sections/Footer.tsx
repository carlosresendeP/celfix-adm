import { useEffect, useRef } from "react";
import { LogoMark } from "@/components/chrome/Logo";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { gsap, reducedMotion } from "@/lib/motion";
import { useSiteContent } from "@/site/SiteContentContext";
import { scrollToId } from "@/lib/useSmoothScroll";

const SOCIALS = [
  { label: "Instagram", short: "In" },
  { label: "WhatsApp", short: "Wa" },
  { label: "TikTok", short: "Tk" },
  { label: "YouTube", short: "Yt" },
];

export function Footer() {
  const { footer, brand } = useSiteContent();
  const wordmark = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = wordmark.current;
    if (!el || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: 30, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <footer className="relative overflow-hidden bg-ink-950 pt-16 text-white">
      <div className="shell relative z-10">
        <div className="grid grid-cols-2 gap-10 border-b border-white/8 pb-12 lg:grid-cols-[1.45fr_repeat(3,minmax(0,1fr))]">
          <Reveal className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              {brand.logo ? (
                <img
                  src={brand.logo}
                  alt={`${brand.name}${brand.accent}`}
                  className="h-9 w-auto max-w-[160px] object-contain"
                />
              ) : (
                <>
                  <LogoMark />
                  <span className="font-display text-[19px] font-bold">
                    {brand.name}
                    <span className="text-lime-400">{brand.accent}</span>
                  </span>
                </>
              )}
            </div>
            <p className="mt-5 max-w-[290px] text-[12.3px] leading-[1.9] text-white/40">
              {footer.blurb}
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href="#contato"
                  aria-label={s.label}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId("#contato");
                  }}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/6 text-[10px] font-semibold text-white/60 ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-lime-400 hover:text-ink-900"
                >
                  {s.short}
                </a>
              ))}
            </div>
          </Reveal>

          {footer.columns.map((col, i) => (
            <Reveal key={col.title} delay={0.07 * (i + 1)}>
              <h3 className="font-display text-[13px] font-bold tracking-wide">
                {col.title}
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#contato"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToId("#contato");
                      }}
                      className="group inline-flex items-center gap-1.5 text-[12.3px] text-white/40 transition-colors duration-300 hover:text-lime-400"
                    >
                      <span className="h-px w-0 bg-lime-400 transition-all duration-300 group-hover:w-3.5" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-7 sm:flex-row">
          <p className="text-[11.5px] text-white/30">
            © {new Date().getFullYear()} CelFix Assistência Técnica. Todos os direitos
            reservados.
          </p>
          <div className="flex items-center gap-2.5">
            <a
              href="?admin=1"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-[11.5px] text-white/35 transition-colors duration-300 hover:border-white/25 hover:text-white/80"
            >
              Admin login
            </a>
            <Magnetic strength={0.28}>
              <button
                type="button"
                onClick={() => scrollToId("#inicio")}
                className="group inline-flex items-center gap-2 rounded-full border border-white/12 py-2 pl-4 pr-2 text-[11.5px] text-white/60 transition-colors duration-300 hover:border-lime-400/50 hover:text-white"
              >
                Voltar ao topo
                <span className="grid h-7 w-7 place-items-center rounded-full bg-lime-400 text-ink-900 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <Icon name="arrow" className="h-3.5 w-3.5 -rotate-90" strokeWidth={2} />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none relative select-none overflow-hidden">
        <p
          ref={wordmark}
          className="translate-y-[20%] text-center font-display text-[19vw] font-extrabold leading-none tracking-tighter text-white/[0.04]"
        >
          CelFix
        </p>
      </div>
    </footer>
  );
}
