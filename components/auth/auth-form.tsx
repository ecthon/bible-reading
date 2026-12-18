"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"entrar" | "criar">("entrar");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);

    try {
      const supabase = createClient();
      if (mode === "criar") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        if (!data.session) {
          setMessage(
            "Conta criada. Confirme pelo link que enviamos para o seu e-mail e depois entre.",
          );
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
      router.push("/");
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error &&
          error.message.includes("NEXT_PUBLIC_SUPABASE")
          ? "O app está sem a configuração do banco neste deploy. Avise o responsável."
          : error instanceof Error
            ? error.message
            : "Algo deu errado. Tente de novo.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) setMessage(error.message);
    } catch {
      setMessage("O app está sem a configuração do banco neste deploy.");
    }
  }

  const inputClass =
    "h-11 w-full rounded-lg border border-zinc-200 bg-transparent px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-zinc-700";

  return (
    <div className="w-full max-w-sm">
      <h1 className="text-xl font-bold">
        {mode === "entrar" ? "Entrar" : "Criar conta"}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Sua evolução de leitura fica salva e sincroniza entre aparelhos.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
        {mode === "criar" && (
          <input
            className={inputClass}
            placeholder="Seu nome"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            required
          />
        )}
        <input
          className={inputClass}
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />
        <input
          className={inputClass}
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete={
            mode === "criar" ? "new-password" : "current-password"
          }
          minLength={6}
          required
        />
        {message && (
          <p className="text-sm text-muted-foreground" role="status">
            {message}
          </p>
        )}
        <Button type="submit" className="h-11" disabled={busy}>
          {busy
            ? "Aguarde…"
            : mode === "entrar"
              ? "Entrar"
              : "Criar conta"}
        </Button>
      </form>

      <Button
        type="button"
        variant="outline"
        className="mt-3 h-11 w-full"
        onClick={handleGoogle}
      >
        Continuar com Google
      </Button>

      <button
        type="button"
        className="mt-4 w-full text-center text-sm text-muted-foreground underline-offset-4 hover:underline"
        onClick={() => {
          setMode(mode === "entrar" ? "criar" : "entrar");
          setMessage(null);
        }}
      >
        {mode === "entrar"
          ? "Ainda não tem conta? Criar conta"
          : "Já tem conta? Entrar"}
      </button>
    </div>
  );
}
