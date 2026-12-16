export function authError(error: unknown): string {
  const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
  if (code === "invalid_credentials") return "E-mail ou senha incorretos.";
  if (code === "email_not_confirmed") return "Confirme seu e-mail antes de entrar.";
  if (code === "user_already_exists") return "Não foi possível cadastrar. Tente entrar ou recuperar sua senha.";
  if (code === "over_email_send_rate_limit" || code === "over_request_rate_limit") return "Muitas tentativas. Aguarde alguns minutos e tente novamente.";
  if (code === "weak_password") return "Escolha uma senha mais forte.";
  return "Não foi possível concluir. Verifique sua conexão e tente novamente.";
}
export function validatePasswords(password: string, confirmation: string): string | null {
  if (password.length < 8) return "Use uma senha com pelo menos 8 caracteres.";
  if (password !== confirmation) return "As senhas não coincidem.";
  return null;
}
