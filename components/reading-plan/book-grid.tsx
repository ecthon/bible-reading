import { Button } from "@/components/ui/button";
import type { Book } from "@/lib/reading-plan";

type BookGridProps = {
  title: string;
  books: Book[];
  onSelect: (book: Book) => void;
};

export function BookGrid({ title, books, onSelect }: BookGridProps) {
  return (
    <section className="flex flex-col gap-3" aria-label={title}>
      <h2 className="font-semibold">{title}</h2>
      <div className="grid grid-cols-5 gap-2">
        {books.map((book) => (
          <Button
            key={book.abbreviation}
            type="button"
            variant="outline"
            size="sm"
            className="h-9 w-full"
            aria-label={`Abrir ${book.name}`}
            title={book.name}
            onClick={() => onSelect(book)}
          >
            {book.abbreviation}
          </Button>
        ))}
      </div>
    </section>
  );
}
