import { HugeiconsIcon } from "@hugeicons/react";
import { XIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { allBooks, type Book, type ReadingState } from "@/lib/reading-plan";

type BooksDrawerProps = {
  selectedBook: Book | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  readChapters: ReadingState;
  onToggleChapter: (book: Book, chapter: number) => void;
  expandedBook: string;
  onExpandedBookChange: (book: string) => void;
};

export function BooksDrawer({
  selectedBook,
  open,
  onOpenChange,
  readChapters,
  onToggleChapter,
  expandedBook,
  onExpandedBookChange,
}: BooksDrawerProps) {
  const orderedBooks = selectedBook
    ? [
        selectedBook,
        ...allBooks.filter(
          (book) => book.abbreviation !== selectedBook.abbreviation,
        ),
      ]
    : [];

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="mx-auto flex max-h-[85dvh] w-full max-w-xl flex-col rounded-t-4xl border border-zinc-200 dark:border-zinc-800">
        <DrawerHeader className="flex flex-row items-center justify-between gap-4 px-4 py-4 text-left sm:px-6">
          <div className="flex flex-col gap-0 text-left">
            <DrawerTitle className="text-xl font-bold">Livros</DrawerTitle>
            <DrawerDescription>
              Marque os capítulos que você já leu.
            </DrawerDescription>
          </div>
          <DrawerClose asChild>
            <Button
              variant="ghost"
              className="size-10 rounded-full bg-zinc-200/50 px-4 text-zinc-800 hover:bg-zinc-200/70"
              type="button"
            >
              <HugeiconsIcon
                icon={XIcon}
                size={24}
                color="currentColor"
                strokeWidth={2}
              />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <div className="min-h-0 overflow-y-auto px-4 pb-6">
          {selectedBook && (
            <Accordion
              key={selectedBook.abbreviation}
              type="single"
              collapsible
              value={expandedBook}
              onValueChange={onExpandedBookChange}
              className="gap-1"
            >
              {orderedBooks.map((book) => (
                <AccordionItem
                  key={book.abbreviation}
                  value={book.abbreviation}
                >
                  <AccordionTrigger className="text-base">
                    {book.name}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div
                      className="grid grid-cols-5 gap-2 p-2"
                      aria-label={`Capítulos de ${book.name}`}
                    >
                      {Array.from({ length: book.chapters }, (_, index) => {
                        const chapter = index + 1;
                        const isRead =
                          readChapters[book.abbreviation]?.[chapter] ?? false;

                        return (
                          <Button
                            key={chapter}
                            type="button"
                            variant={isRead ? "default" : "secondary"}
                            className="h-12 w-full"
                            aria-label={`${book.name}, capítulo ${chapter}`}
                            aria-pressed={isRead}
                            onClick={() => onToggleChapter(book, chapter)}
                          >
                            {chapter}
                          </Button>
                        );
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
