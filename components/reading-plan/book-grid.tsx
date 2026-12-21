import { Button } from "@/components/ui/button";
import type { Book, ReadingState } from "@/lib/reading-plan";

type BookGridProps = {
  title: string;
  books: Book[];
  readChapters: ReadingState;
  onSelect: (book: Book) => void;
};

export function BookGrid({
  title,
  books,
  readChapters,
  onSelect,
}: BookGridProps) {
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
              variant="ghost"
              size="sm"
              className={`h-11 w-full rounded-xl text-[13px] font-semibold ${
                done
                  ? "accent-soft accent-text accent-soft-hover"
                  : partial
                    ? "accent-soft accent-text"
                    : "bg-muted/70 hover:bg-muted"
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
