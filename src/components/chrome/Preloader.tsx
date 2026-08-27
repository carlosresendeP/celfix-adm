import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { reducedMotion } from "@/lib/motion";
import { lockScroll } from "@/lib/useSmoothScroll";
import { useSiteContent } from "@/site/SiteContentContext";

const EASE = [0.76, 0, 0.24, 1] as const;

export function Preloader({ onDone }: { onDone?: () => void }) {
  const { brand } = useSiteContent();
  const [hidden, setHidden] = useState(() => reducedMotion());

  useEffect(() => {
    if (hidden) {
      onDone?.();
      return;
    }
    lockScroll(true);
    const t = setTimeout(() => setHidden(true), 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (hidden) {
      lockScroll(false);
      onDone?.();
    }
  }, [hidden, onDone]);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-ink-950"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.55 }}
        >
          {/* wipe panels */}
          <div className="absolute inset-0 flex">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="h-full flex-1 bg-ink-950"
                initial={{ scaleY: 1 }}
                exit={{ scaleY: 0 }}
                style={{ transformOrigin: "top" }}
                transition={{ duration: 0.75, ease: EASE, delay: i * 0.07 }}
              />
            ))}
          </div>

          <motion.div
            className="relative flex flex-col items-center gap-6"
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.4, ease: "easeIn" }}
          >
            <motion.span
              initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="grid h-14 w-14 place-items-center rounded-2xl bg-lime-400"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7 text-ink-900" aria-hidden="true">
                <rect
                  x="7"
                  y="2.5"
                  width="10"
                  height="19"
                  rx="2.4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <motion.path
                  d="M9.6 12.2l1.9 2 3.2-4.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, delay: 0.35, ease: "easeInOut" }}
                />
              </svg>
            </motion.span>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
                className="font-display text-[15px] font-semibold tracking-[0.3em] text-white/70 uppercase"
              >
                {brand.name}
                {brand.accent}
              </motion.p>
            </div>

            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.35, ease: "easeInOut" }}
                className="block h-full origin-left bg-lime-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
