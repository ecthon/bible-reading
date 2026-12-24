"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { BookCheckIcon, FireIcon } from "@hugeicons/core-free-icons";
import {
  newTestamentBooks,
  oldTestamentBooks,
  type Book,
  type ReadingState,
} from "@/lib/reading-plan";

type ReadingStatsProps = {
  readChapters: ReadingState;
  readDates: string[];
};

function countRead(books: Book[], readChapters: ReadingState) {
  return books.reduce((total, book) => {
    const chapters = readChapters[book.abbreviation] ?? {};
    return (
      total +
      Object.entries(chapters).filter(
        ([chapter, read]) => read && Number(chapter) <= book.chapters,
      ).length
    );
  }, 0);
}

function totalChapters(books: Book[]) {
  return books.reduce((total, book) => total + book.chapters, 0);
}

export function currentStreak(readDates: string[]) {
  const days = new Set(
    readDates.map((date) => {
      const parsed = new Date(date);
      return `${parsed.getFullYear()}-${parsed.getMonth()}-${parsed.getDate()}`;
    }),
  );
  const cursor = new Date();
  const key = (date: Date) =>
    `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  // Se ainda não leu hoje, a sequência conta a partir de ontem.
  if (!days.has(key(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(key(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full accent-bar transition-all dark:accent-soft0"
        style={{ width: `${Math.min(100, value)}%` }}
      />
    </div>
  );
}

export function ReadingStats({ readChapters, readDates }: ReadingStatsProps) {
  const oldRead = countRead(oldTestamentBooks, readChapters);
  const newRead = countRead(newTestamentBooks, readChapters);
  const oldTotal = totalChapters(oldTestamentBooks);
  const newTotal = totalChapters(newTestamentBooks);
  const read = oldRead + newRead;
  const total = oldTotal + newTotal;
  const percent = total ? (read / total) * 100 : 0;
  const booksDone = [...oldTestamentBooks, ...newTestamentBooks].filter(
    (book) => countRead([book], readChapters) === book.chapters,
  ).length;
  const streak = currentStreak(readDates);

  return (
    <section
      aria-label="Estatísticas de leitura"
      className="mt-6 rounded-3xl bg-card p-4 sm:p-6"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base font-semibold">Sua leitura</h2>
        <p className="text-sm text-muted-foreground">
          {read} de {total} capítulos
        </p>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight">
        {percent.toFixed(percent < 10 && percent > 0 ? 1 : 0).replace(".", ",")}
        %
        <span className="ml-2 text-sm font-normal text-muted-foreground">
          da Bíblia lida
        </span>
      </p>
      <div className="mt-3">
        <ProgressBar value={percent} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-medium">Antigo Testamento</p>
          <p className="mt-0.5 text-muted-foreground">
            {oldRead}/{oldTotal} capítulos
          </p>
          <div className="mt-2">
            <ProgressBar value={oldTotal ? (oldRead / oldTotal) * 100 : 0} />
          </div>
        </div>
        <div>
          <p className="font-medium">Novo Testamento</p>
          <p className="mt-0.5 text-muted-foreground">
            {newRead}/{newTotal} capítulos
          </p>
          <div className="mt-2">
            <ProgressBar value={newTotal ? (newRead / newTotal) * 100 : 0} />
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 text-sm">
        <span className="inline-flex items-center gap-1 rounded-full accent-soft px-3 py-1 font-medium accent-text">
          <HugeiconsIcon icon={BookCheckIcon} size={16} />
          {booksDone}{" "}
          {booksDone === 1 ? "livro concluído" : "livros concluídos"}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full accent-soft px-3 py-1 font-medium accent-text">
          <HugeiconsIcon icon={FireIcon} size={16} className="text-orange-500" />
          {streak} {streak === 1 ? "dia seguido" : "dias seguidos"}
        </span>
      </div>
    </section>
  );
}

export function ReadingStatsSummary({
  readChapters,
  readDates,
}: ReadingStatsProps) {
  const read =
    countRead(oldTestamentBooks, readChapters) +
    countRead(newTestamentBooks, readChapters);
  const total =
    totalChapters(oldTestamentBooks) + totalChapters(newTestamentBooks);
  const percent = total ? (read / total) * 100 : 0;
  const streak = currentStreak(readDates);
  const percentLabel = percent
    .toFixed(percent < 10 && percent > 0 ? 1 : 0)
    .replace(".", ",");

  return (
    <p className="mt-6 rounded-2xl accent-soft px-4 py-3 text-sm text-muted-foreground ">
      <span className="text-base font-bold text-foreground">
        {percentLabel}%
      </span>{" "}
      da Bíblia lida
      {streak > 0 && (
        <>
          {" · "}
          <HugeiconsIcon
            icon={FireIcon}
            size={16}
            className="inline align-[-3px] text-orange-500"
          />{" "}
          {streak} {streak === 1 ? "dia seguido" : "dias seguidos"}
        </>
      )}
    </p>
  );
}
