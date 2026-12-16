import type { ReactNode } from "react";
export function AuthFrame({ title, children }: { title: string; children: ReactNode }) {
  return <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
    <div className="w-full max-w-md">
      <div className="mb-8 text-center"><div className="font-display text-3xl font-semibold">Nossa Reforma</div><p className="mt-2 text-sm text-muted-foreground">Controle financeiro da obra</p></div>
      <section className="card-soft p-6 sm:p-8"><h1 className="mb-6 text-2xl font-semibold">{title}</h1>{children}</section>
    </div>
  </main>;
}
