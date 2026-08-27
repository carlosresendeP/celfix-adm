import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/cn";
import { lockScroll, scrollToId } from "@/lib/useSmoothScroll";
import { useSiteContent } from "@/site/SiteContentContext";
import { EASE } from "@/lib/motion";

export function Header() {
  const { nav, brand, contact } = useSiteContent();
  const phone = contact.items.find((i) => i.icon === "phone");
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#inicio");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.28,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for the active nav pill
  useEffect(() => {
    const sections = nav
      .map((n) => document.querySelector<HTMLElement>(n.href))
      .filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => () => lockScroll(false), []);

  const go = (href: string) => {
    if (open) {
      setOpen(false);
      lockScroll(false);
    }
    requestAnimationFrame(() => scrollToId(href));
  };

  const toggle = () => {
    const next = !open;
    setOpen(next);
    lockScroll(next);
  };

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        className={cn(
          "fixed inset-x-0 top-0 z-[90] transition-all duration-500",
          scrolled
            ? "bg-ink-950/80 py-2.5 shadow-[0_16px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "py-5",
        )}
      >
        <div className="shell flex items-center justify-between gap-4">
          <Logo name={brand.name} accent={brand.accent} logo={brand.logo} />

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-0.5 rounded-full bg-white/[0.055] p-1.5 ring-1 ring-inset ring-white/10 backdrop-blur-md lg:flex"
          >
            {nav.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.href);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300",
                    isActive ? "text-ink-900" : "text-white/70 hover:text-white",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-lime-400"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Button
                variant="white"
                size="sm"
                icon="plus"
                href="#contato"
                onClick={(e) => {
                  e.preventDefault();
                  go("#contato");
                }}
              >
                Orçamento Grátis
              </Button>
            </div>

            <button
              type="button"
              onClick={toggle}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-inset ring-white/15 transition-colors hover:bg-lime-400 hover:text-ink-900 lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={cn(
                    "absolute left-0 h-[1.6px] w-4 rounded bg-current transition-all duration-300",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-1.5 h-[1.6px] w-4 rounded bg-current transition-all duration-200",
                    open && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-[1.6px] w-4 rounded bg-current transition-all duration-300",
                    open ? "top-1.5 -rotate-45" : "top-3",
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX: progress }}
          className={cn(
            "mt-2.5 h-[2px] origin-left bg-lime-400 transition-opacity duration-500",
            scrolled ? "opacity-100" : "opacity-0",
          )}
          aria-hidden="true"
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="fixed inset-0 z-[80] bg-ink-950 lg:hidden"
          >
            <div className="grid-lines absolute inset-0 opacity-40" aria-hidden="true" />
            <nav className="relative flex h-full flex-col justify-center gap-1 px-8">
              {nav.map((item, i) => (
                <div key={item.href} className="overflow-hidden py-1">
                  <motion.a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.href);
                    }}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.06 }}
                    className="flex items-baseline gap-3 font-display text-[34px] font-bold text-white/90 transition-colors hover:text-lime-400"
                  >
                    <span className="font-sans text-[11px] font-medium text-lime-400/60">
                      0{i + 1}
                    </span>
                    {item.label}
                  </motion.a>
                </div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-10 flex flex-col gap-4"
              >
                <Button
                  variant="lime"
                  size="lg"
                  href="#contato"
                  magnetic={false}
                  onClick={(e) => {
                    e.preventDefault();
                    go("#contato");
                  }}
                >
                  Fazer orçamento
                </Button>
                {phone && (
                  <p className="flex items-center gap-2 text-[12px] text-white/40">
                    <Icon name="phone" className="h-4 w-4 text-lime-400" />
                    {phone.value.replace(/\n/g, " · ")}
                  </p>
                )}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
