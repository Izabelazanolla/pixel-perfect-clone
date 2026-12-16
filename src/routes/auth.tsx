import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { Button } from "@/components/ui/button";
import { authError } from "@/lib/auth/errors";
import { pageHead } from "@/lib/finance/meta";
export const Route = createFileRoute("/auth")({ head: pageHead("Entrar", "Acesse sua conta Nossa Reforma."), component: Page });
function Page() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { setReady(true); }, []);
  return <AuthFrame title="Entrar"><form className="grid gap-4" onSubmit={async (e) => {
    e.preventDefault(); setBusy(true); setError("");
    const form = new FormData(e.currentTarget);
    try {
      const { error: err } = await supabase.auth.signInWithPassword({ email: String(form.get("email")).trim(), password: String(form.get("password")) });
      if (err) { setError(authError(err)); return; }
      await navigate({ to: "/", replace: true });
    } catch (err) { setError(authError(err)); } finally { setBusy(false); }
  }}>
    <label className="grid gap-1 text-sm">E-mail<input className="field" name="email" type="email" autoComplete="email" required /></label>
    <label className="grid gap-1 text-sm">Senha<input className="field" name="password" type="password" autoComplete="current-password" required /></label>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <Button type="submit" disabled={!ready || busy}>{!ready ? "Carregando…" : busy ? "Entrando…" : "Entrar"}</Button>
    <Link to="/recuperar-senha" className="text-sm text-primary">Esqueci minha senha</Link>
    <p className="text-sm text-muted-foreground">Ainda não tem conta? <Link to="/cadastro" className="font-semibold text-primary">Criar conta</Link></p>
  </form></AuthFrame>;
}
