import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/lib/auth/session";
import { Button } from "@/components/ui/button";
import { authError } from "@/lib/auth/errors";
export function AccountControl() {
  const { session } = useSession(); const queries = useQueryClient(); const navigate = useNavigate(); const [busy, setBusy] = useState(false);
  return <div className="mt-6 grid gap-2 border-t pt-4"><p className="truncate text-xs text-muted-foreground">{session?.user.email}</p><Button variant="outline" disabled={busy} onClick={async () => {
    setBusy(true); try { await queries.cancelQueries(); queries.clear(); const { error } = await supabase.auth.signOut(); if (error) { toast.error(authError(error)); return; } await navigate({ to: "/auth", replace: true }); } catch (err) { toast.error(authError(err)); } finally { setBusy(false); }
  }}>{busy ? "Saindo…" : "Sair da conta"}</Button></div>;
}
