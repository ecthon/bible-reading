"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { BookGrid } from "@/components/reading-plan/book-grid";
import { BooksDrawer } from "@/components/reading-plan/books-drawer";
import { ProfileMenu } from "@/components/reading-plan/profile-menu";
import { ReadingStatsSummary } from "@/components/reading-plan/reading-stats";
import {
  newTestamentBooks,
  oldTestamentBooks,
  type Book,
  type ReadingState,
} from "@/lib/reading-plan";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { fetchProgress, setChapterRead } from "@/lib/supabase/progress";

export function ReadingPlan() {
  const [open, setOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [expandedBook, setExpandedBook] = useState("");
  const [readChapters, setReadChapters] = useState<ReadingState>({});
  const [readDates, setReadDates] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  const configured = isSupabaseConfigured();
  const supabase = useMemo(
    () => (configured ? createClient() : null),
    [configured],
  );

  const loadProgress = useCallback(async () => {
    if (!supabase) return;
    try {
      const progress = await fetchProgress(supabase);
      setReadChapters(progress.state);
      setReadDates(progress.readDates);
      setSyncError(null);
    } catch {
      setSyncError("Não consegui carregar seu progresso salvo.");
    }
  }, [supabase]);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      if (data.user) void loadProgress();
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        void loadProgress();
      } else {
        setReadChapters({});
        setReadDates([]);
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase, loadProgress]);

  function selectBook(book: Book) {
    setSelectedBook(book);
    setExpandedBook(book.abbreviation);
    setOpen(true);
  }

  async function toggleChapter(book: Book, chapter: number) {
    const wasRead = readChapters[book.abbreviation]?.[chapter] ?? false;

    // Atualiza a tela na hora; se salvar falhar, volta atrás.
    setReadChapters((current) => ({
      ...current,
      [book.abbreviation]: {
        ...current[book.abbreviation],
        [chapter]: !wasRead,
      },
    }));

    if (!wasRead) {
      setReadDates((current) => [...current, new Date().toISOString()]);
    } else {
      // Remove uma marca de hoje para a sequência refletir o desmarcar.
      setReadDates((current) => {
        const today = new Date().toDateString();
        const index = current.findIndex(
          (date) => new Date(date).toDateString() === today,
        );
        return index === -1
          ? current
          : [...current.slice(0, index), ...current.slice(index + 1)];
      });
    }
    if (!supabase || !user) return;

    try {
      await setChapterRead(
        supabase,
        user.id,
        book.abbreviation,
        chapter,
        !wasRead,
      );
      setSyncError(null);
    } catch {
      setReadChapters((current) => ({
        ...current,
        [book.abbreviation]: {
          ...current[book.abbreviation],
          [chapter]: wasRead,
        },
      }));
      setSyncError("Não consegui salvar. Verifique sua conexão e tente de novo.");
    }
  }

  async function handleSignOut() {
    await supabase?.auth.signOut();
    setUser(null);
    setReadChapters({});
    setReadDates([]);
  }

  return (
    <main className="min-h-screen">
      <div className="mx-auto w-full max-w-md px-4 py-8 sm:max-w-xl sm:px-6 md:max-w-3xl md:px-8 lg:max-w-5xl lg:py-12">
        <header className="flex w-full items-center justify-between">
          <div className="flex flex-col gap-0">
            <h1 className="text-xl font-bold">Plano de leitura</h1>
            <p className="text-sm text-muted-foreground">
              Continue seu plano de leitura anual
            </p>
          </div>
          <ProfileMenu
            user={user}
            onSignOut={handleSignOut}
            readChapters={readChapters}
            readDates={readDates}
          />
        </header>

        {!user && (
          <p className="mt-6 rounded-2xl border border-zinc-200 p-4 text-sm dark:border-zinc-600">
            <a href="/login" className="font-medium underline underline-offset-4">
              Entre ou crie uma conta
            </a>{" "}
            para salvar sua evolução e continuar de qualquer aparelho. Sem
            conta, as marcações valem só nesta visita.
          </p>
        )}
        {syncError && (
          <p className="mt-6 rounded-2xl border border-red-200 p-4 text-sm text-red-700 dark:border-red-900 dark:text-red-300">
            {syncError}
          </p>
        )}

        {user && (
          <ReadingStatsSummary readChapters={readChapters} readDates={readDates} />
        )}

        <div
          id="plano-de-leitura"
          className="mt-8 w-full rounded-2xl border border-zinc-200 p-4 sm:p-6 dark:border-zinc-600"
        >
          <div className="flex flex-col gap-6">
            <BookGrid
              title="Antigo Testamento"
              books={oldTestamentBooks}
              onSelect={selectBook}
            />
            <BookGrid
              title="Novo Testamento"
              books={newTestamentBooks}
              onSelect={selectBook}
            />
          </div>
        </div>
      </div>
      <BooksDrawer
        selectedBook={selectedBook}
        open={open}
        onOpenChange={setOpen}
        readChapters={readChapters}
        onToggleChapter={toggleChapter}
        expandedBook={expandedBook}
        onExpandedBookChange={setExpandedBook}
      />
    </main>
  );
}
