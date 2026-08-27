import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Icon, type IconName } from "./Icon";
import { Magnetic } from "@/components/motion/Magnetic";

type Variant = "lime" | "dark" | "white" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  lime: "bg-lime-400 text-ink-900 hover:bg-lime-300",
  dark: "bg-ink-900 text-white hover:bg-ink-700",
  white: "bg-white text-ink-900 hover:bg-cream",
  ghost:
    "border border-current/20 text-current hover:bg-current/5 [&_span]:border-current",
};

const sizes: Record<Size, string> = {
  sm: "text-[12.5px] gap-2 pl-4 pr-1.5 py-1.5",
  md: "text-[13.5px] gap-2.5 pl-5 pr-2 py-2",
  lg: "text-[14.5px] gap-3 pl-6 pr-2.5 py-2.5",
};

const bullets: Record<Size, string> = {
  sm: "h-6 w-6",
  md: "h-7 w-7",
  lg: "h-9 w-9",
};

export function Button({
  children,
  href = "#",
  variant = "lime",
  size = "md",
  className,
  icon = "arrowUpRight",
  magnetic = true,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: IconName | null;
  magnetic?: boolean;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const node = (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group/btn relative inline-flex items-center overflow-hidden rounded-full font-medium",
        "transition-colors duration-300 will-change-transform",
        variants[variant],
        sizes[size],
        !icon && "pr-5",
        className,
      )}
    >
      {/* sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-[750ms] ease-out group-hover/btn:translate-x-full"
      />
      <span className="relative whitespace-nowrap">{children}</span>
      {icon && (
        <span
          className={cn(
            "relative grid shrink-0 place-items-center rounded-full transition-transform duration-300 ease-out group-hover/btn:rotate-45",
            bullets[size],
            variant === "lime"
              ? "bg-ink-900 text-lime-400"
              : "bg-lime-400 text-ink-900",
          )}
        >
          <Icon name={icon} className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
      )}
    </a>
  );

  return magnetic ? <Magnetic strength={0.2}>{node}</Magnetic> : node;
}
