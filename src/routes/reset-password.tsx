import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/lib/auth/session";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { Button } from "@/components/ui/button";
import { authError, validatePasswords } from "@/lib/auth/errors";
import { pageHead } from "@/lib/finance/meta";
export const Route = createFileRoute("/reset-password")({ head: pageHead("Nova senha", "Defina uma nova senha com seu link de recuperação."), component: Page });
function Page() {
  const { loading, recovery, session } = useSession(); const navigate = useNavigate(); const queries = useQueryClient();
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  return <AuthFrame title="Nova senha">{loading ? <p role="status">Verificando link…</p> : !recovery || !session ? <div className="space-y-4 text-sm"><p role="alert">Abra o link recebido por e-mail. Se ele expirou, solicite outro.</p><Link to="/recuperar-senha" className="text-primary">Solicitar novo link</Link></div> : <form className="grid gap-4" onSubmit={async (e) => {
    e.preventDefault(); setError(""); const form = new FormData(e.currentTarget); const password = String(form.get("password")); const invalid = validatePasswords(password, String(form.get("confirmation")));
    if (invalid) { setError(invalid); return; } setBusy(true);
    try { const { error: err } = await supabase.auth.updateUser({ password }); if (err) { setError(authError(err)); return; } await queries.cancelQueries(); queries.clear(); const { error: logoutError } = await supabase.auth.signOut(); if (logoutError) { setError(authError(logoutError)); return; } await navigate({ to: "/auth", replace: true }); }
    catch (err) { setError(authError(err)); } finally { setBusy(false); }
  }}><p className="text-sm text-muted-foreground">Após salvar, entre com sua nova senha.</p>
    <label className="grid gap-1 text-sm">Nova senha<input className="field" name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
    <label className="grid gap-1 text-sm">Confirmar nova senha<input className="field" name="confirmation" type="password" autoComplete="new-password" minLength={8} required /></label>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button type="submit" disabled={busy}>{busy ? "Salvando…" : "Salvar nova senha"}</Button>
  </form>}</AuthFrame>;
}
