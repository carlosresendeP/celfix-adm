import { useCallback, useEffect, useState } from "react";
import { useSmoothScroll } from "@/lib/useSmoothScroll";
import { ScrollTrigger } from "@/lib/motion";

import { Preloader } from "@/components/chrome/Preloader";
import { Cursor } from "@/components/chrome/Cursor";
import { Header } from "@/components/chrome/Header";

import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Brands } from "@/components/sections/Brands";
import { Process } from "@/components/sections/Process";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

/** Public marketing site — visual identity left unchanged. */
export default function Site() {
  useSmoothScroll();
  const [, setReady] = useState(false);

  const handleReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timers = [600, 1600, 2600].map((ms) => setTimeout(refresh, ms));
    window.addEventListener("load", refresh);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <>
      <Preloader onDone={handleReady} />
      <Cursor />

      <a
        href="#servicos"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[140] focus:rounded-full focus:bg-lime-400 focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-ink-900"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main>
        <Hero />
        <Highlights />
        <About />
        <Services />
        <Brands />
        <Process />
        <Pricing />
        <Testimonials />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
