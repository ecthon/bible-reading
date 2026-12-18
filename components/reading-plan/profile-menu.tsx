"use client";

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
import { ChevronLeft } from "lucide-react";

type ProfileMenuProps = {
  user: User | null;
  onSignOut: () => void;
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

export function ProfileMenu({ user, onSignOut }: ProfileMenuProps) {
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
          className="size-10 rounded-full bg-zinc-200/50 p-2 text-zinc-800 hover:bg-zinc-200/70 dark:bg-zinc-800/50 dark:text-zinc-200 dark:hover:bg-zinc-800/70"
          aria-label="Abrir menu"
          type="button"
        >
          <HugeiconsIcon
            icon={Menu09Icon}
            size={24}
            color="currentColor"
            strokeWidth={2}
          />
        </Button>
      </SheetTrigger>
      <SheetContent
        className="gap-0 px-4 pb-4 border-none sm:px-6 sm:pb-6"
        showCloseButton={false}
      >
        <div className="flex h-12 items-center">
          <SheetClose asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-10 text-zinc-500"
              aria-label="Voltar"
              type="button"
            >
              <ChevronLeft size={32} className="size-8 shrink-0" />
            </Button>
          </SheetClose>
        </div>
        <section
          aria-label={`Perfil de ${displayName}`}
          className="flex flex-1 flex-col items-center justify-center text-center"
        >
          <div
            aria-hidden="true"
            className="relative mb-8 flex size-16 items-center justify-center rounded-full border-[3px] border-indigo-500"
          >
            <Avatar className="size-full">
              {avatarUrl && <AvatarImage src={avatarUrl} />}
              <AvatarFallback className="font-bold">
                {initials(user) || "?"}
              </AvatarFallback>
            </Avatar>
          </div>
          <SheetHeader className="items-center gap-1 p-0 text-center">
            <SheetTitle className="text-2xl font-bold tracking-tight">
              {displayName}
            </SheetTitle>
            <SheetDescription className="sr-only">
              Perfil e conta do plano de leitura.
            </SheetDescription>
          </SheetHeader>
          {user?.email && (
            <p className="mt-3 text-sm text-muted-foreground">{user.email}</p>
          )}
        </section>
        <SheetFooter className="gap-2 px-0 pb-0">
          <nav aria-label="Navegação principal">
            <SheetClose asChild>
              <a
                href="#plano-de-leitura"
                className="block rounded-lg px-3 py-2 text-center text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Plano de leitura
              </a>
            </SheetClose>
          </nav>
          {user ? (
            <Button variant="destructive" type="button" onClick={onSignOut}>
              Sair do aplicativo
            </Button>
          ) : (
            <Button asChild type="button">
              <a href="/login">Entrar ou criar conta</a>
            </Button>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
