import Site from "@/site/Site";
import { AdminApp, isAdminRoute } from "@/admin/AdminApp";
import { SiteContentProvider } from "@/site/SiteContentContext";

export default function App() {
  if (isAdminRoute()) return <AdminApp />;
  return (
    <SiteContentProvider>
      <Site />
    </SiteContentProvider>
  );
}
