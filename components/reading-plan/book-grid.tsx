import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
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
          const stateLabel = done
            ? "concluído"
            : partial
              ? `em progresso, ${read} de ${book.chapters} capítulos`
              : "não iniciado";
          return (
            <Button
              key={book.abbreviation}
              type="button"
              variant="ghost"
              size="sm"
              className={`relative h-11 w-full rounded-xl text-[13px] font-semibold ${
                done
                  ? "accent-solid"
                  : partial
                    ? "accent-soft accent-text accent-soft-hover ring-1 ring-inset accent-border"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              }`}
              aria-label={`Abrir ${book.name}, ${stateLabel}`}
              title={`${book.name} · ${stateLabel}`}
              onClick={() => onSelect(book)}
            >
              {book.abbreviation}
              {done && (
                <HugeiconsIcon
                  icon={Tick02Icon}
                  size={10}
                  strokeWidth={2.4}
                  className="absolute right-1.5 top-1.5"
                />
              )}
              {partial && (
                <span className="accent-bar absolute bottom-1.5 size-1 rounded-full" />
              )}
            </Button>
          );
        })}
      </div>
    </section>
  );
}
