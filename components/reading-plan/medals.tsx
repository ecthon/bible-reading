"use client";

import { useState } from "react";
import Image from "next/image";
import { medals, medalProgress } from "@/lib/medalhas";
import type { ReadingState } from "@/lib/reading-plan";

export function Medals({ readChapters }: { readChapters: ReadingState }) {
  const [selected, setSelected] = useState<string | null>(null);
  const withProgress = medals.map((medal) => ({
    medal,
    ...medalProgress(medal, readChapters),
  }));
  const unlockedCount = withProgress.filter((m) => m.unlocked).length;
  const current = withProgress.find((m) => m.medal.id === selected);

  return (
    <div className="flex flex-col gap-4">
      <div className="accent-soft rounded-3xl px-5 py-4 text-center">
        <p className="accent-text text-2xl font-bold">
          {unlockedCount} de {medals.length} medalhas
        </p>
        <p className="text-sm text-muted-foreground">
          Conclua livros para liberar cada medalha
        </p>
      </div>

      {current ? (
        <div className="rounded-3xl bg-zinc-50 p-5 text-center dark:bg-zinc-900">
          <Image
            src={
              current.unlocked
                ? current.medal.imagem
                : "/api/medalha/bloqueada"
            }
            alt={current.medal.nome}
            width={160}
            height={160}
            className="mx-auto rounded-3xl"
          />
          <h3 className="mt-3 text-lg font-bold">{current.medal.nome}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {current.medal.descricao}
          </p>
          <p className="accent-text mt-2 text-sm font-medium">
            {current.unlocked
              ? "Medalha conquistada 🎉"
              : `${current.medal.desbloqueio} (${current.read} de ${current.total} capítulos)`}
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-3 gap-3">
        {withProgress.map(({ medal, read, total, unlocked }) => (
          <button
            key={medal.id}
            type="button"
            onClick={() => setSelected(selected === medal.id ? null : medal.id)}
            aria-pressed={selected === medal.id}
            className={`flex flex-col items-center gap-1 rounded-3xl bg-zinc-50 p-2 transition dark:bg-zinc-900 ${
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
    </div>
  );
}
