import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_CONTENT } from "../defaults";
import type { SiteContent } from "../types";
import { loadRemoteContent, resetContent, saveRemoteContent, writeLocalContent } from "./content";

type CmsCtx = {
  content: SiteContent;
  setContent: (next: SiteContent | ((prev: SiteContent) => SiteContent)) => void;
  dirty: boolean;
  saving: boolean;
  loading: boolean;
  lastSaved: string | null;
  remote: boolean | null;
  message: string | null;
  save: () => Promise<void>;
  reload: () => Promise<void>;
  reset: () => void;
};

const Ctx = createContext<CmsCtx | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [content, setContentState] = useState<SiteContent>(DEFAULT_CONTENT);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [remote, setRemote] = useState<boolean | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const setContent: CmsCtx["setContent"] = useCallback((next) => {
    setContentState((prev) => (typeof next === "function" ? next(prev) : next));
    setDirty(true);
  }, []);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const data = await loadRemoteContent();
      setContentState(data);
      setDirty(false);
      setLastSaved(data.updatedAt);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const save = useCallback(async () => {
    setSaving(true);
    setMessage(null);
    try {
      const result = await saveRemoteContent(content);
      setContentState(result.content);
      setDirty(false);
      setRemote(result.remote);
      setLastSaved(result.content.updatedAt);
      setMessage(result.remote ? "Publicado com sucesso." : "Salvo neste dispositivo. Conecte o Firebase para publicar.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Falha ao salvar.");
    } finally {
      setSaving(false);
    }
  }, [content]);

  const reset = useCallback(() => {
    const fresh = resetContent();
    setContentState(fresh);
    setDirty(true);
    setMessage("Conteúdo restaurado para o original. Clique em Publicar para confirmar.");
  }, []);

  useEffect(() => {
    if (!dirty) return;
    writeLocalContent(content);
  }, [content, dirty]);

  const value = useMemo(
    () => ({
      content,
      setContent,
      dirty,
      saving,
      loading,
      lastSaved,
      remote,
      message,
      save,
      reload,
      reset,
    }),
    [content, setContent, dirty, saving, loading, lastSaved, remote, message, save, reload, reset],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCms() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCms deve ser usado dentro de CmsProvider");
  return ctx;
}
