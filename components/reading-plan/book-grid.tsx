import { Button } from "@/components/ui/button";
import type { Book, ReadingState } from "@/lib/reading-plan";

type BookGridProps = {
  title: string;
  books: Book[];
  readChapters: ReadingState;
  onSelect: (book: Book) => void;
};

export function BookGrid({ title, books, readChapters, onSelect }: BookGridProps) {
  return (
    <section className="flex flex-col gap-3" aria-label={title}>
      <h2 className="font-semibold">{title}</h2>
      <div className="grid grid-cols-5 gap-2">
        {books.map((book) => {
          const read = Object.values(
            readChapters[book.abbreviation] ?? {},
          ).filter(Boolean).length;
          const done = read >= book.chapters;
          const partial = read > 0 && !done;
          return (
          <Button
            key={book.abbreviation}
            type="button"
            variant="outline"
            size="sm"
            className={`h-9 w-full ${
              done
                ? "border-indigo-200 bg-indigo-50 font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-300"
                : partial
                  ? "border-indigo-100 bg-indigo-50/50 text-indigo-700 dark:border-indigo-950 dark:bg-indigo-950/50 dark:text-indigo-300"
                  : ""
            }`}
            aria-label={`Abrir ${book.name}`}
            title={book.name}
            onClick={() => onSelect(book)}
          >
            {book.abbreviation}
          </Button>
          );
        })}
      </div>
    </section>
  );
}
