"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Dialog } from "radix-ui";
import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon } from "@hugeicons/core-free-icons";
import { createClient } from "@/lib/supabase/client";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"entrar" | "criar">("entrar");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [showConfirmEmail, setShowConfirmEmail] = useState(false);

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
          setShowConfirmEmail(true);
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

      <Dialog.Root open={showConfirmEmail} onOpenChange={setShowConfirmEmail}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white p-6 text-center shadow-xl outline-none dark:bg-zinc-900">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950">
              <HugeiconsIcon icon={Mail01Icon} size={28} />
            </div>
            <Dialog.Title className="mt-4 text-lg font-bold">
              Confirme seu e-mail
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm leading-6 text-zinc-500">
              Enviamos um link de confirmação para{" "}
              <strong className="text-zinc-800 dark:text-zinc-100">{email}</strong>.
              Toque nele para ativar sua conta e depois entre aqui.
              Se não chegar em alguns minutos, olhe a caixa de spam.
            </Dialog.Description>
            <Button
              type="button"
              className="mt-5 h-11 w-full rounded-full"
              onClick={() => {
                setShowConfirmEmail(false);
                setMode("entrar");
                setPassword("");
                setMessage(null);
              }}
            >
              Entendi, ir para o login
            </Button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
