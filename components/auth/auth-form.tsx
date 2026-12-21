"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Dialog } from "radix-ui";
import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon, ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { createClient } from "@/lib/supabase/client";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"entrar" | "criar">("entrar");
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
            data: { username: username.trim().toLowerCase().replace(/^@/, "") || undefined, full_name: `${name.trim()} ${surname.trim()}`.trim(), first_name: name.trim(), last_name: surname.trim() },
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
    "h-11 w-full rounded-lg border border-zinc-200 bg-transparent px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-zinc-800";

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
          <div className="grid grid-cols-2 gap-3">
            <input
              className={inputClass}
              placeholder="Nome"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="given-name"
              required
            />
            <input
              className={inputClass}
              placeholder="Sobrenome"
              value={surname}
              onChange={(event) => setSurname(event.target.value)}
              autoComplete="family-name"
              required
            />
          </div>
        )}
        {mode === "criar" && (
          <input
            className={inputClass}
            placeholder="Código de amigo (ex.: ecthon) — opcional"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            pattern="@?[a-zA-Z0-9_.]{2,32}"
            title="2 a 32 caracteres: letras, números, ponto ou underline"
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
        <div className="relative">
        <input
          className={`${inputClass} pr-11`}
          type={showPassword ? "text" : "password"}
          placeholder="Senha"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete={
            mode === "criar" ? "new-password" : "current-password"
          }
          minLength={6}
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
          className="absolute right-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:text-foreground"
        >
          <HugeiconsIcon icon={showPassword ? ViewOffIcon : ViewIcon} size={20} strokeWidth={1.8} />
        </button>
        </div>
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
        className="mt-3 h-11 w-full gap-2"
        onClick={handleGoogle}
      >
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.1 3.7-8.8z"/>
          <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5l-3.9 3C3.3 21.3 7.3 24 12 24z"/>
          <path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4l-3.9-3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l3.9-3z"/>
          <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l3.9 3c.9-2.8 3.6-4.9 6.8-4.9z"/>
        </svg>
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
