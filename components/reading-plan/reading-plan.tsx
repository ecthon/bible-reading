"use client";

import { useState } from "react";
import { BookGrid } from "@/components/reading-plan/book-grid";
import { BooksDrawer } from "@/components/reading-plan/books-drawer";
import { ProfileMenu } from "@/components/reading-plan/profile-menu";
import {
  newTestamentBooks,
  oldTestamentBooks,
  type Book,
  type ReadingState,
} from "@/lib/reading-plan";

export function ReadingPlan() {
  const [open, setOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [expandedBook, setExpandedBook] = useState("");
  const [readChapters, setReadChapters] = useState<ReadingState>({});

  function selectBook(book: Book) {
    setSelectedBook(book);
    setExpandedBook(book.abbreviation);
    setOpen(true);
  }

  function toggleChapter(book: Book, chapter: number) {
    setReadChapters((current) => ({
      ...current,
      [book.abbreviation]: {
        ...current[book.abbreviation],
        [chapter]: !(current[book.abbreviation]?.[chapter] ?? false),
      },
    }));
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
          <ProfileMenu />
        </header>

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
