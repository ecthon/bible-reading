"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Analytics01Icon,
  BookOpen01Icon,
  Medal01Icon,
  UserGroupIcon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { AppView } from "@/components/reading-plan/app-menu";

type BottomNavProps = {
  view: AppView;
  onNavigate: (view: AppView) => void;
  avatarUrl?: string;
  displayName: string;
};

const tabs: { view: AppView; label: string; icon: typeof BookOpen01Icon }[] = [
  { view: "check", label: "Início", icon: BookOpen01Icon },
  { view: "estatisticas", label: "Stats", icon: Analytics01Icon },
  { view: "medalhas", label: "Medalhas", icon: Medal01Icon },
  { view: "amigos", label: "Amigos", icon: UserGroupIcon },
];

export function BottomNav({ view, onNavigate, avatarUrl, displayName }: BottomNavProps) {
  const profileActive = view === "perfil" || view === "configuracoes" || view === "sobre";
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <div className="mx-auto flex max-w-md items-stretch gap-1 rounded-full bg-card/85 p-1.5 shadow-lg shadow-black/10 ring-1 ring-black/5 backdrop-blur-xl dark:ring-white/10">
        {tabs.map((tab) => {
          const active = view === tab.view;
          return (
            <button
              key={tab.view}
              type="button"
              onClick={() => onNavigate(tab.view)}
              aria-current={active ? "page" : undefined}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-full px-1 py-2 text-[11px] font-medium transition ${
                active ? "accent-soft accent-text" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <HugeiconsIcon icon={tab.icon} size={22} strokeWidth={active ? 2 : 1.7} />
              {tab.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => onNavigate("perfil")}
          aria-current={profileActive ? "page" : undefined}
          className={`flex flex-1 flex-col items-center gap-0.5 rounded-full px-1 py-2 text-[11px] font-medium transition ${
            profileActive ? "accent-soft accent-text" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {avatarUrl ? (
            <Avatar className="size-[22px]">
              <AvatarImage src={avatarUrl} />
              <AvatarFallback className="accent-soft text-[10px] font-bold accent-text">
                {displayName.slice(0, 1).toUpperCase() || "?"}
              </AvatarFallback>
            </Avatar>
          ) : (
            <HugeiconsIcon icon={UserIcon} size={22} strokeWidth={profileActive ? 2 : 1.7} />
          )}
          Perfil
        </button>
      </div>
    </nav>
  );
}
