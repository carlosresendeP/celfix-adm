import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Badge({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "solid";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-medium",
        tone === "light" && "bg-lime-400/18 text-ink-900 ring-1 ring-inset ring-ink-900/8",
        tone === "dark" && "bg-white/6 text-lime-400 ring-1 ring-inset ring-white/12",
        tone === "solid" && "bg-lime-400 text-ink-900",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative flex h-1.5 w-1.5",
          tone === "dark" ? "text-lime-400" : "text-lime-500",
        )}
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
      </span>
      {children}
    </span>
  );
}
