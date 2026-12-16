import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { FinanceProvider } from "@/lib/finance/store";
import { AppShell } from "@/components/finance/AppShell";
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });
    return { user: data.user };
  },
  pendingComponent: () => <main className="flex min-h-screen items-center justify-center"><p role="status">Verificando sua sessão…</p></main>,
  component: ProtectedLayout,
});
function ProtectedLayout() {
  return <FinanceProvider><AppShell><Outlet /></AppShell></FinanceProvider>;
}
