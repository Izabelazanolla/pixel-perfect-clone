import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { Button } from "@/components/ui/button";
import { authError, validatePasswords } from "@/lib/auth/errors";
import { pageHead } from "@/lib/finance/meta";
export const Route = createFileRoute("/cadastro")({ head: pageHead("Criar conta", "Cadastre sua conta Nossa Reforma."), component: Page });
function Page() {
  const [ready, setReady] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState(""), [sent, setSent] = useState(false);
  useEffect(() => { setReady(true); }, []);
  return <AuthFrame title="Criar conta">{sent ? <div role="status" className="space-y-4 text-sm"><p>Confira seu e-mail para confirmar o cadastro antes de entrar. Verifique também a pasta de spam.</p><Link to="/auth" className="text-primary">Voltar para entrar</Link></div> : <form className="grid gap-4" onSubmit={async (e) => {
    e.preventDefault(); setError(""); const form = new FormData(e.currentTarget);
    const password = String(form.get("password")); const invalid = validatePasswords(password, String(form.get("confirmation")));
    if (invalid) { setError(invalid); return; }
    setBusy(true);
    try {
      const { error: err } = await supabase.auth.signUp({ email: String(form.get("email")).trim(), password, options: { data: { display_name: String(form.get("name")).trim() }, emailRedirectTo: window.location.origin + "/auth" } });
      if (err) setError(authError(err)); else setSent(true);
    } catch (err) { setError(authError(err)); } finally { setBusy(false); }
  }}>
    <label className="grid gap-1 text-sm">Nome<input className="field" name="name" autoComplete="name" maxLength={120} required /></label>
    <label className="grid gap-1 text-sm">E-mail<input className="field" name="email" type="email" autoComplete="email" required /></label>
    <label className="grid gap-1 text-sm">Senha<input className="field" name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
    <label className="grid gap-1 text-sm">Confirmar senha<input className="field" name="confirmation" type="password" autoComplete="new-password" minLength={8} required /></label>
    <p className="text-xs text-muted-foreground">Use pelo menos 8 caracteres. O cadastro precisa de confirmação por e-mail.</p>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <Button type="submit" disabled={!ready || busy}>{!ready ? "Carregando…" : busy ? "Cadastrando…" : "Criar conta"}</Button>
    <Link to="/auth" className="text-sm text-primary">Já tenho conta</Link>
  </form>}</AuthFrame>;
}
