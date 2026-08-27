import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import type { AdminPage } from "../types";
import { useAuth } from "../lib/auth";
import { useCms } from "../lib/cms";

const NAV: { id: AdminPage; label: string; icon: string }[] = [
  { id: "dashboard", label: "Visão geral", icon: "▣" },
  { id: "textos", label: "Textos", icon: "Aa" },
  { id: "cores", label: "Cores", icon: "◈" },
  { id: "imagens", label: "Imagens", icon: "▣" },
  { id: "servicos", label: "Serviços", icon: "⚙" },
  { id: "planos", label: "Planos", icon: "▤" },
  { id: "depoimentos", label: "Depoimentos", icon: "❝" },
  { id: "faq", label: "FAQ", icon: "?" },
  { id: "contato", label: "Contato", icon: "@" },
];

export function CoderMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid h-9 w-9 place-items-center rounded-xl bg-orange-500 text-white shadow-[0_8px_18px_-10px_rgba(249,115,22,1)]",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M8.2 7.2 4.6 12l3.6 4.8M15.8 7.2 19.4 12l-3.6 4.8M13.1 6.4l-2.2 11.2"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function AdminLayout({
  page,
  onPage,
  children,
}: {
  page: AdminPage;
  onPage: (p: AdminPage) => void;
  children: ReactNode;
}) {
  const { user, logout } = useAuth();
  const { dirty, saving, save, message } = useCms();

  return (
    <div className="cm-admin flex min-h-screen bg-[#f4f4f2] text-gray-900">
      <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col bg-gray-900 text-white lg:flex">
        <div className="flex items-center gap-2.5 px-5 py-6">
          <CoderMark />
          <div>
            <p className="text-[16px] font-bold leading-none tracking-tight">
              coder<span className="text-orange-500">max</span>
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/35">
              Painel CMS
            </p>
          </div>
        </div>

        <nav className="cm-scroll flex-1 space-y-0.5 overflow-y-auto px-3">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onPage(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition",
                page === item.id
                  ? "bg-orange-500 text-white shadow-[0_10px_24px_-14px_rgba(249,115,22,1)]"
                  : "text-white/55 hover:bg-white/6 hover:text-white",
              )}
            >
              <span className="w-5 text-center text-[12px] opacity-80">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="border-t border-white/8 p-4">
          <p className="truncate text-[12px] text-white/70">{user?.email || "Administrador"}</p>
          <button
            type="button"
            onClick={() => void logout()}
            className="mt-2 text-[12px] font-medium text-orange-400 hover:text-orange-300"
          >
            Sair da conta
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-gray-200 bg-white/90 px-4 py-3 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3 lg:hidden">
            <CoderMark className="h-8 w-8 rounded-lg" />
            <span className="text-[15px] font-bold">
              coder<span className="text-orange-500">max</span>
            </span>
          </div>
          <div className="hidden lg:block">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-400">
              CelFix · conteúdo do site
            </p>
            <p className="text-[15px] font-semibold text-gray-900">
              {NAV.find((n) => n.id === page)?.label}
            </p>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {dirty && (
              <span className="hidden rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-semibold text-orange-600 sm:inline">
                Alterações não publicadas
              </span>
            )}
            <button
              type="button"
              onClick={() => void save()}
              disabled={saving}
              className="rounded-xl bg-gray-900 px-4 py-2 text-[13px] font-semibold text-white hover:bg-black disabled:opacity-50"
            >
              {saving ? "Publicando…" : "Publicar"}
            </button>
          </div>
        </header>

        <div className="cm-scroll flex gap-1 overflow-x-auto border-b border-gray-200 bg-white px-3 py-2 lg:hidden">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onPage(item.id)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-[12px] font-medium",
                page === item.id ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-600",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {message && (
          <p className="border-b border-orange-100 bg-orange-50 px-5 py-2 text-[12.5px] text-orange-800">
            {message}
          </p>
        )}

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-7 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
