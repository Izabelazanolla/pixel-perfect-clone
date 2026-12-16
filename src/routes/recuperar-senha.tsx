import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { Button } from "@/components/ui/button";
import { authError } from "@/lib/auth/errors";
import { pageHead } from "@/lib/finance/meta";
export const Route = createFileRoute("/recuperar-senha")({ head: pageHead("Recuperar senha", "Solicite um link para recuperar sua senha."), component: Page });
function Page() {
  const [ready, setReady] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState(""), [sent, setSent] = useState(false);
  useEffect(() => { setReady(true); }, []);
  return <AuthFrame title="Recuperar senha"><form className="grid gap-4" onSubmit={async (e) => {
    e.preventDefault(); setBusy(true); setError(""); const email = String(new FormData(e.currentTarget).get("email")).trim();
    try { const { error: err } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/reset-password" }); if (err) setError(authError(err)); else setSent(true); }
    catch (err) { setError(authError(err)); } finally { setBusy(false); }
  }}>
    {sent ? <p role="status" className="text-sm">Se houver uma conta para este e-mail, você receberá um link para redefinir a senha.</p> : <><p className="text-sm text-muted-foreground">Informe o e-mail da sua conta.</p><label className="grid gap-1 text-sm">E-mail<input className="field" name="email" type="email" autoComplete="email" required /></label><Button type="submit" disabled={!ready || busy}>{!ready ? "Carregando…" : busy ? "Enviando…" : "Enviar link"}</Button></>}
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Link to="/auth" className="text-sm text-primary">Voltar para entrar</Link>
  </form></AuthFrame>;
}
