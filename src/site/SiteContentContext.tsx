import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_CONTENT } from "@/admin/defaults";
import type { SiteContent } from "@/admin/types";
import { subscribeRemoteContent } from "@/admin/lib/content";

const Ctx = createContext<SiteContent>(DEFAULT_CONTENT);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);

  useEffect(() => {
    const unsubscribe = subscribeRemoteContent(setContent);
    return unsubscribe;
  }, []);

  useEffect(() => {
    const root = document.documentElement.style;
    content.colors.forEach((c) => root.setProperty(`--color-${c.key}`, c.value));
  }, [content.colors]);

  return <Ctx.Provider value={content}>{children}</Ctx.Provider>;
}

export function useSiteContent() {
  return useContext(Ctx);
}
