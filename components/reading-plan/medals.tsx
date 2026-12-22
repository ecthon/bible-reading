"use client";

import { useState } from "react";
import Image from "next/image";
import { medals, medalProgress } from "@/lib/medalhas";
import type { ReadingState } from "@/lib/reading-plan";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

export function Medals({ readChapters }: { readChapters: ReadingState }) {
  const [selected, setSelected] = useState<string | null>(null);
  const withProgress = medals.map((medal) => ({
    medal,
    ...medalProgress(medal, readChapters),
  }));
  const unlockedCount = withProgress.filter((m) => m.unlocked).length;
  const current = withProgress.find((m) => m.medal.id === selected);

  return (
    <div className="mt-6 flex flex-col gap-5">
      <div className="rounded-3xl bg-card px-5 py-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-base font-semibold">
            <span className="tabular-nums">{unlockedCount}</span> de{" "}
            <span className="tabular-nums">{medals.length}</span> medalhas
          </p>
          <p className="text-xs text-muted-foreground">
            Conclua livros para liberar
          </p>
        </div>
        <div className="accent-soft mt-3 h-1.5 overflow-hidden rounded-full">
          <div
            className="accent-bar h-full rounded-full transition-all"
            style={{
              width: `${Math.max((unlockedCount / medals.length) * 100, unlockedCount > 0 ? 4 : 0)}%`,
            }}
          />
        </div>
      </div>


      <div className="grid grid-cols-3 gap-3">
        {withProgress.map(({ medal, read, total, unlocked }) => (
          <button
            key={medal.id}
            type="button"
            onClick={() => setSelected(medal.id)}
            aria-pressed={selected === medal.id}
            className={`flex flex-col items-center gap-1 rounded-3xl bg-card p-2 transition ${
              selected === medal.id ? "accent-soft ring-1 accent-border" : ""
            }`}
          >
            <Image
              src={unlocked ? medal.imagem : "/api/medalha/bloqueada"}
              alt={medal.nome}
              width={96}
              height={96}
              className="rounded-2xl"
            />
            <span className="text-xs font-semibold">{medal.nome}</span>
            <span className="text-[11px] text-muted-foreground">
              {unlocked ? "Conquistada" : `${read}/${total} capítulos`}
            </span>
          </button>
        ))}
      </div>

      <Drawer
        open={current !== undefined}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DrawerContent className="min-h-[62dvh] border-none rounded-t-2xl">
          {current ? (
            <div className="mx-auto flex w-full max-w-sm flex-1 flex-col items-center justify-center px-5 pb-10 text-center">
              <DrawerHeader className="sr-only">
                <DrawerTitle>{current.medal.nome}</DrawerTitle>
                <DrawerDescription>{current.medal.descricao}</DrawerDescription>
              </DrawerHeader>
              <Image
                src={
                  current.unlocked
                    ? current.medal.imagem
                    : "/api/medalha/bloqueada"
                }
                alt={current.medal.nome}
                width={220}
                height={220}
                className="mx-auto rounded-3xl"
              />
              <h3 className="mt-4 text-xl font-bold">{current.medal.nome}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {current.medal.descricao}
              </p>
              <p className="accent-text mt-3 text-sm font-medium">
                {current.unlocked
                  ? "Medalha conquistada 🎉"
                  : `${current.medal.desbloqueio} (${current.read} de ${current.total} capítulos)`}
              </p>
            </div>
          ) : null}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
