import { useState } from "react";
import "./admin.css";
import type { AdminPage } from "./types";
import { AuthProvider, useAuth } from "./lib/auth";
import { CmsProvider } from "./lib/cms";
import { AdminLayout } from "./components/Layout";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Texts } from "./pages/Texts";
import { Colors } from "./pages/Colors";
import { Images } from "./pages/Images";
import {
  ContactEditor,
  FaqEditor,
  PlansEditor,
  ServicesEditor,
  TestimonialsEditor,
} from "./pages/Lists";

function Shell() {
  const { user, loading } = useAuth();
  const [page, setPage] = useState<AdminPage>("dashboard");

  if (loading) {
    return (
      <div className="cm-admin grid min-h-screen place-items-center bg-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-gray-200 border-t-orange-500" />
          <p className="mt-4 text-[13px] text-gray-500">Carregando Codermax…</p>
        </div>
      </div>
    );
  }

  if (!user) return <Login />;

  return (
    <CmsProvider>
      <AdminLayout page={page} onPage={setPage}>
        {page === "dashboard" && <Dashboard onPage={setPage} />}
        {page === "textos" && <Texts />}
        {page === "cores" && <Colors />}
        {page === "imagens" && <Images />}
        {page === "servicos" && <ServicesEditor />}
        {page === "depoimentos" && <TestimonialsEditor />}
        {page === "faq" && <FaqEditor />}
        {page === "planos" && <PlansEditor />}
        {page === "contato" && <ContactEditor />}
      </AdminLayout>
    </CmsProvider>
  );
}

export function AdminApp() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}

export function isAdminRoute() {
  if (typeof window === "undefined") return false;
  const { pathname, search, hash } = window.location;
  const path = pathname.replace(/\/+$/, "");
  if (path.endsWith("/admin")) return true;
  if (new URLSearchParams(search).has("admin")) return true;
  if (hash === "#admin" || hash.startsWith("#/admin")) return true;
  return false;
}
