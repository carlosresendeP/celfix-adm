import { cn } from "@/utils/cn";
import { scrollToId } from "@/lib/useSmoothScroll";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid h-8 w-8 place-items-center rounded-[10px] bg-lime-400",
        className,
      )}
    >
      <span className="absolute inset-[3px] rounded-[7px] border border-ink-900/20" />
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-ink-900" aria-hidden="true">
        <rect
          x="7"
          y="2.5"
          width="10"
          height="19"
          rx="2.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M9.6 12.2l1.9 2 3.2-4.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Logo({
  dark = false,
  name = "Cel",
  accent = "Fix",
  logo,
}: {
  dark?: boolean;
  name?: string;
  accent?: string;
  logo?: string;
}) {
  return (
    <a
      href="#inicio"
      onClick={(e) => {
        e.preventDefault();
        scrollToId("#inicio");
      }}
      aria-label={`${name}${accent} — voltar ao início`}
      className="group inline-flex items-center gap-2.5"
    >
      {logo ? (
        <img
          src={logo}
          alt={`${name}${accent}`}
          className="h-9 w-auto max-w-[160px] object-contain transition-transform duration-500 group-hover:-rotate-3"
        />
      ) : (
        <>
          <LogoMark className="transition-transform duration-500 group-hover:-rotate-12" />
          <span
            className={cn(
              "font-display text-[19px] font-bold tracking-tight",
              dark ? "text-ink-900" : "text-white",
            )}
          >
            {name}
            <span className="text-lime-400">{accent}</span>
          </span>
        </>
      )}
    </a>
  );
}
