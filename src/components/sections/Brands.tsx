import { useSiteContent } from "@/site/SiteContentContext";

export function Brands() {
  const { brands } = useSiteContent();
  const row = [...brands, ...brands];
  return (
    <section
      aria-label="Marcas atendidas"
      className="marquee-group relative overflow-hidden border-y border-ink-900/8 bg-cream py-7"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-cream to-transparent sm:w-32"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-cream to-transparent sm:w-32"
      />

      <div className="marquee items-center" style={{ ["--speed" as string]: "34s" }}>
        {row.map((brand, i) => (
          <span key={`${brand}-${i}`} className="flex shrink-0 items-center">
            <span className="cursor-default px-8 font-display text-[19px] font-semibold text-ink-900/25 transition-colors duration-300 hover:text-ink-900/75 sm:px-10 sm:text-[23px]">
              {brand}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-lime-500/60" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
}
