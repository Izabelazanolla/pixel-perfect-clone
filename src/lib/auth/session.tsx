import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
const SessionContext = createContext<{ session: Session | null; loading: boolean; recovery: boolean }>({ session: null, loading: true, recovery: false });
export function SessionProvider({ children }: { children: ReactNode }) {
  const router = useRouter(); const queries = useQueryClient();
  const [session, setSession] = useState<Session | null>(null), [loading, setLoading] = useState(true), [recovery, setRecovery] = useState(false);
  useEffect(() => {
    let active = true;
    if (new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery") setRecovery(true);
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, next) => {
      if (!active) return;
      setSession(next); setLoading(false);
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
      if (event === "SIGNED_OUT") { setRecovery(false); queries.clear(); }
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        void router.invalidate();
        if (event !== "SIGNED_OUT") void queries.invalidateQueries();
      }
    });
    void supabase.auth.getSession().then(({ data }) => { if (active) { setSession(data.session); setLoading(false); } }).catch(() => { if (active) setLoading(false); });
    return () => { active = false; subscription.unsubscribe(); };
  }, [router, queries]);
  return <SessionContext.Provider value={{ session, loading, recovery }}>{children}</SessionContext.Provider>;
}
export const useSession = () => useContext(SessionContext);
