"use client";

import { useState } from "react";

import type { User } from "@supabase/supabase-js";
import { HugeiconsIcon } from "@hugeicons/react";
import Menu09Icon from "@hugeicons/core-free-icons/Menu09Icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { ReadingStats } from "@/components/reading-plan/reading-stats";
import type { ReadingState } from "@/lib/reading-plan";

type ProfileMenuProps = {
  user: User | null;
  onSignOut: () => void;
  readChapters: ReadingState;
  readDates: string[];
};

function initials(user: User | null) {
  const name =
    (user?.user_metadata?.full_name as string | undefined) ??
    user?.email ??
    "";
  const parts = name.replace(/@.*/, "").split(/[\s._-]+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function ProfileMenu({
  user,
  onSignOut,
  readChapters,
  readDates,
}: ProfileMenuProps) {
  const [view, setView] = useState<"perfil" | "estatisticas">("perfil");
  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ??
    user?.email ??
    "Visitante";
  const avatarUrl = user?.user_metadata?.avatar_url as string | undefined;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-11 rounded-full p-0 ring-1 ring-zinc-200/80 transition hover:ring-indigo-200 focus-visible:ring-2 focus-visible:ring-indigo-300 dark:ring-zinc-800 dark:hover:ring-indigo-900"
          aria-label={user ? "Abrir menu do perfil" : "Abrir menu"}
          type="button"
        >
          {user ? (
            <Avatar className="size-full">
              {avatarUrl && <AvatarImage src={avatarUrl} />}
              <AvatarFallback className="bg-indigo-50 text-sm font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {initials(user) || "?"}
              </AvatarFallback>
            </Avatar>
          ) : (
            <span className="flex size-full items-center justify-center rounded-full bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
              <HugeiconsIcon
                icon={Menu09Icon}
                size={22}
                color="currentColor"
                strokeWidth={2}
              />
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent
        className="gap-0 px-4 pb-4 border-none sm:px-6 sm:pb-6"
        showCloseButton={false}
      >
        <div className="flex h-12 items-center">
          {view === "estatisticas" ? (
            <Button
              variant="ghost"
              size="icon"
              className="size-10 text-zinc-500"
              aria-label="Voltar ao perfil"
              type="button"
              onClick={() => setView("perfil")}
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={20} />
            </Button>
          ) : (
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-10 text-zinc-500"
                aria-label="Voltar"
                type="button"
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} size={20} />
              </Button>
            </SheetClose>
          )}
        </div>
        {view === "estatisticas" ? (
          <div className="flex-1 overflow-y-auto pb-2">
            <h2 className="text-xl font-bold tracking-tight">Estatísticas</h2>
            <ReadingStats readChapters={readChapters} readDates={readDates} />
          </div>
        ) : (
          <>
        <section
          aria-label={`Perfil de ${displayName}`}
          className="flex flex-1 flex-col items-center justify-center text-center"
        >
          <div
            aria-hidden="true"
            className="relative mb-5 flex size-20 items-center justify-center rounded-full bg-indigo-50 ring-1 ring-indigo-100 dark:bg-indigo-950 dark:ring-indigo-900"
          >
            <Avatar className="size-full">
              {avatarUrl && <AvatarImage src={avatarUrl} />}
              <AvatarFallback className="bg-transparent text-xl font-bold text-indigo-700 dark:text-indigo-300">
                {initials(user) || "?"}
              </AvatarFallback>
            </Avatar>
          </div>
          <SheetHeader className="items-center gap-1 p-0 text-center">
            <SheetTitle className="max-w-full truncate text-xl font-bold tracking-tight">
              {displayName}
            </SheetTitle>
            <SheetDescription className="sr-only">
              Perfil e conta do plano de leitura.
            </SheetDescription>
          </SheetHeader>
          {user?.email && (
            <p className="mt-1 max-w-full truncate text-sm text-muted-foreground">{user.email}</p>
          )}
          {user && (
            <div className="mt-6 w-full max-w-xs rounded-2xl bg-zinc-50 px-4 py-3 text-left ring-1 ring-zinc-100 dark:bg-zinc-900 dark:ring-zinc-800">
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">Progresso</p>
              <p className="mt-1 text-sm font-medium">Salvo e sincronizado entre aparelhos</p>
            </div>
          )}
        </section>
          </>
        )}
        <SheetFooter className="gap-2 px-0 pb-0">
          <nav aria-label="Navegação principal" className="flex flex-col gap-2">
            {user && view === "perfil" && (
              <button
                type="button"
                onClick={() => setView("estatisticas")}
                className="block w-full rounded-2xl px-3 py-3 text-center text-sm font-medium ring-1 ring-zinc-100 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:ring-zinc-800 dark:hover:bg-zinc-900"
              >
                Estatísticas
              </button>
            )}
            <SheetClose asChild>
              <a
                href="#plano-de-leitura"
                className="block h-11 rounded-2xl px-3 py-3 text-center text-sm font-medium ring-1 ring-zinc-100 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:ring-zinc-800 dark:hover:bg-zinc-900"
              >
                Plano de leitura
              </a>
            </SheetClose>
          </nav>
          {user ? (
            <Button variant="outline" type="button" onClick={onSignOut} className="h-11 rounded-2xl px-3 py-3 border-red-100 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-950 dark:hover:bg-red-950">
              Sair do aplicativo
            </Button>
          ) : (
            <Button asChild type="button" className="h-11 px-3 py-3 rounded-2xl">
              <a href="/login">Entrar ou criar conta</a>
            </Button>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
