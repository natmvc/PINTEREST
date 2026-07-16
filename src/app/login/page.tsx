"use client";

import { useState } from "react";
import { Pin, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "cadastro">("login");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim() || password.length < 6) {
      toast.error("Informe um e-mail válido e uma senha com pelo menos 6 caracteres.");
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      const result = mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
      if (result.error) throw result.error;
      if (mode === "cadastro" && !result.data.session) {
        toast.success("Cadastro realizado. Confirme seu e-mail antes de entrar.");
        setMode("login");
      } else {
        toast.success("Acesso realizado com sucesso.");
        window.location.href = "/";
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível acessar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-stone-100 p-4">
      <section className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-xl md:p-8">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-rose-600 text-white"><Pin size={20} fill="currentColor" /></span>
          <div><p className="font-semibold">PinFlow</p><p className="text-xs text-muted">Área privada</p></div>
        </div>
        <div className="mt-8">
          <p className="eyebrow">{mode === "login" ? "Bem-vinda de volta" : "Primeiro acesso"}</p>
          <h1 className="mt-1 text-2xl font-semibold">{mode === "login" ? "Entrar na plataforma" : "Criar sua conta"}</h1>
        </div>
        <form className="mt-7 space-y-5" onSubmit={submit}>
          <label><span className="field-label">E-mail</span><input className="field" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label><span className="field-label">Senha</span><input className="field" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required /></label>
          <button className="button-primary w-full" disabled={loading}>{loading && <Loader2 className="animate-spin" size={17} />}{mode === "login" ? "Entrar" : "Criar conta"}</button>
        </form>
        <button className="mt-5 w-full text-sm text-stone-600 hover:text-rose-700" onClick={() => setMode(mode === "login" ? "cadastro" : "login")}>
          {mode === "login" ? "Ainda não tenho conta" : "Já tenho uma conta"}
        </button>
      </section>
    </main>
  );
}
