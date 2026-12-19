"use client";

import type { User } from "@supabase/supabase-js";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Analytics01Icon,
  BookOpen01Icon,
  InformationCircleIcon,
  Login01Icon,
  Logout01Icon,
  Medal01Icon,
  Settings01Icon,
  UserGroupIcon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export type AppView =
  "check" | "estatisticas" | "perfil" | "configuracoes" | "sobre";

type AppMenuProps = {
  user: User | null;
  view: AppView;
  onNavigate: (view: AppView) => void;
  onSignOut: () => void;
  percentLabel: string;
};

function initials(user: User | null) {
  const name =
    (user?.user_metadata?.full_name as string | undefined) ?? user?.email ?? "";
  return name
    .replace(/@.*/, "")
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

const tabs: { view: AppView; label: string; icon: typeof BookOpen01Icon }[] = [
  { view: "check", label: "Check de leitura", icon: BookOpen01Icon },
  { view: "estatisticas", label: "Estatísticas", icon: Analytics01Icon },
];

const more: { view: AppView; label: string; icon: typeof Settings01Icon }[] = [
  { view: "perfil", label: "Perfil", icon: UserIcon },
  { view: "configuracoes", label: "Configurações", icon: Settings01Icon },
  { view: "sobre", label: "Sobre", icon: InformationCircleIcon },
];

export function AppMenu({
  user,
  view,
  onNavigate,
  percentLabel,
}: AppMenuProps) {
  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ??
    user?.email ??
    "Visitante";
  const avatarUrl = user?.user_metadata?.avatar_url as string | undefined;

  function item(entry: {
    view: AppView;
    label: string;
    icon: typeof Settings01Icon;
  }) {
    const Icon = entry.icon;
    const active = view === entry.view;
    return (
      <SheetClose asChild key={entry.view}>
        <button
          type="button"
          onClick={() => onNavigate(entry.view)}
          aria-current={active ? "page" : undefined}
          className={`flex w-full items-center gap-3 rounded-full px-4 py-3 text-left text-[15px] transition ${
            active
              ? "accent-soft font-semibold accent-text-strong "
              : "font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900"
          }`}
        >
          <HugeiconsIcon
            icon={Icon}
            size={20}
            strokeWidth={1.8}
            className="shrink-0"
          />
          {entry.label}
        </button>
      </SheetClose>
    );
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-11 rounded-full p-0 ring-1 ring-zinc-200/80 transition focus-visible:ring-2 dark:ring-zinc-800 "
          aria-label="Abrir menu"
          type="button"
        >
          <Avatar className="size-full">
            {avatarUrl && <AvatarImage src={avatarUrl} />}
            <AvatarFallback className="accent-soft text-sm font-bold accent-text ">
              {initials(user) || "?"}
            </AvatarFallback>
          </Avatar>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-[85%] max-w-xs gap-0 px-4 pb-6"
        showCloseButton={false}
      >
        <SheetTitle className="pt-4 text-xl font-bold tracking-tight">
          Leitura da Bíblia
        </SheetTitle>
        <SheetDescription className="sr-only">
          Menu principal do aplicativo.
        </SheetDescription>

        <p className="mt-6 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
          Abas
        </p>
        <nav aria-label="Abas" className="mt-2 flex flex-col gap-1">
          {tabs.map(item)}
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center gap-3 rounded-full px-4 py-3 text-left text-[15px] font-medium text-zinc-400"
          >
            <HugeiconsIcon
              icon={Medal01Icon}
              size={20}
              strokeWidth={1.8}
              className="shrink-0"
            />
            Medalhas
            <span className="ml-auto rounded-full accent-soft px-2 py-0.5 text-[10px] font-bold accent-text ">
              EM BREVE
            </span>
          </button>
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center gap-3 rounded-full px-4 py-3 text-left text-[15px] font-medium text-zinc-400"
          >
            <HugeiconsIcon
              icon={UserGroupIcon}
              size={20}
              strokeWidth={1.8}
              className="shrink-0"
            />
            Amigos
            <span className="ml-auto rounded-full accent-soft px-2 py-0.5 text-[10px] font-bold accent-text ">
              EM BREVE
            </span>
          </button>
        </nav>

        <div className="mt-5 border-t border-zinc-100 dark:border-zinc-800" />
        <p className="mt-5 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
          Mais
        </p>
        <nav aria-label="Mais" className="mt-2 flex flex-col gap-1">
          {more.map(item)}
          {user ? (
            <SheetClose asChild>
              <button
                type="button"
                onClick={onSignOut}
                className="flex w-full items-center gap-3 rounded-full px-4 py-3 text-left text-[15px] font-medium text-red-600 transition hover:bg-red-50 dark:hover:bg-red-950"
              >
                <HugeiconsIcon
                  icon={Logout01Icon}
                  size={20}
                  strokeWidth={1.8}
                  className="shrink-0"
                />
                Sair
              </button>
            </SheetClose>
          ) : (
            <a
              href="/login"
              className="flex w-full items-center gap-3 rounded-full px-4 py-3 text-left text-[15px] font-medium transition hover:bg-zinc-50 dark:hover:bg-zinc-900"
            >
              <HugeiconsIcon
                icon={Login01Icon}
                size={20}
                strokeWidth={1.8}
                className="shrink-0"
              />
              Entrar
            </a>
          )}
        </nav>

        <div className="mt-auto flex items-center gap-3 pt-8">
          <Avatar className="size-10">
            {avatarUrl && <AvatarImage src={avatarUrl} />}
            <AvatarFallback className="accent-soft text-sm font-bold accent-text ">
              {initials(user) || "?"}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{displayName}</p>
            <p className="truncate text-xs text-muted-foreground">
              {user ? `${percentLabel}% da Bíblia lida` : "Sem conta"}
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
