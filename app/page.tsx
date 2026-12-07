"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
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
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { XIcon } from "@hugeicons/core-free-icons";
import Menu09Icon from "@hugeicons/core-free-icons/Menu09Icon";
import { ChevronLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Copy01Icon from "@hugeicons/core-free-icons/Copy01Icon";

type Book = { abbreviation: string; name: string; chapters: number };

const oldTestamentBooks: Book[] = [
  { abbreviation: "Gn", name: "Gênesis", chapters: 50 },
  { abbreviation: "Ex", name: "Êxodo", chapters: 40 },
  { abbreviation: "Lv", name: "Levítico", chapters: 27 },
  { abbreviation: "Nm", name: "Números", chapters: 36 },
  { abbreviation: "Dt", name: "Deuteronômio", chapters: 34 },
  { abbreviation: "Js", name: "Josué", chapters: 24 },
  { abbreviation: "Jz", name: "Juízes", chapters: 21 },
  { abbreviation: "Rt", name: "Rute", chapters: 4 },
  { abbreviation: "1Sm", name: "1 Samuel", chapters: 31 },
  { abbreviation: "2Sm", name: "2 Samuel", chapters: 24 },
  { abbreviation: "1Rs", name: "1 Reis", chapters: 22 },
  { abbreviation: "2Rs", name: "2 Reis", chapters: 25 },
  { abbreviation: "1Cr", name: "1 Crônicas", chapters: 29 },
  { abbreviation: "2Cr", name: "2 Crônicas", chapters: 36 },
  { abbreviation: "Ed", name: "Esdras", chapters: 10 },
  { abbreviation: "Ne", name: "Neemias", chapters: 13 },
  { abbreviation: "Et", name: "Ester", chapters: 10 },
  { abbreviation: "Jó", name: "Jó", chapters: 42 },
  { abbreviation: "Sl", name: "Salmos", chapters: 150 },
  { abbreviation: "Pv", name: "Provérbios", chapters: 31 },
  { abbreviation: "Ec", name: "Eclesiastes", chapters: 12 },
  { abbreviation: "Ct", name: "Cânticos", chapters: 8 },
  { abbreviation: "Is", name: "Isaías", chapters: 66 },
  { abbreviation: "Jr", name: "Jeremias", chapters: 52 },
  { abbreviation: "Lm", name: "Lamentações", chapters: 5 },
  { abbreviation: "Ez", name: "Ezequiel", chapters: 48 },
  { abbreviation: "Dn", name: "Daniel", chapters: 12 },
  { abbreviation: "Os", name: "Oseias", chapters: 14 },
  { abbreviation: "Jl", name: "Joel", chapters: 3 },
  { abbreviation: "Am", name: "Amós", chapters: 9 },
  { abbreviation: "Ob", name: "Obadias", chapters: 1 },
  { abbreviation: "Jn", name: "Jonas", chapters: 4 },
  { abbreviation: "Mq", name: "Miqueias", chapters: 7 },
  { abbreviation: "Na", name: "Naum", chapters: 3 },
  { abbreviation: "Hc", name: "Habacuque", chapters: 3 },
  { abbreviation: "Sf", name: "Sofonias", chapters: 3 },
  { abbreviation: "Ag", name: "Ageu", chapters: 2 },
  { abbreviation: "Zc", name: "Zacarias", chapters: 14 },
  { abbreviation: "Ml", name: "Malaquias", chapters: 4 },
];

const newTestamentBooks: Book[] = [
  { abbreviation: "Mt", name: "Mateus", chapters: 28 },
  { abbreviation: "Mc", name: "Marcos", chapters: 16 },
  { abbreviation: "Lc", name: "Lucas", chapters: 24 },
  { abbreviation: "Jo", name: "João", chapters: 21 },
  { abbreviation: "At", name: "Atos", chapters: 28 },
  { abbreviation: "Rm", name: "Romanos", chapters: 16 },
  { abbreviation: "1Co", name: "1 Coríntios", chapters: 16 },
  { abbreviation: "2Co", name: "2 Coríntios", chapters: 13 },
  { abbreviation: "Gl", name: "Gálatas", chapters: 6 },
  { abbreviation: "Ef", name: "Efésios", chapters: 6 },
  { abbreviation: "Fp", name: "Filipenses", chapters: 4 },
  { abbreviation: "Cl", name: "Colossenses", chapters: 4 },
  { abbreviation: "1Ts", name: "1 Tessalonicenses", chapters: 5 },
  { abbreviation: "2Ts", name: "2 Tessalonicenses", chapters: 3 },
  { abbreviation: "1Tm", name: "1 Timóteo", chapters: 6 },
  { abbreviation: "2Tm", name: "2 Timóteo", chapters: 4 },
  { abbreviation: "Tt", name: "Tito", chapters: 3 },
  { abbreviation: "Fm", name: "Filemom", chapters: 1 },
  { abbreviation: "Hb", name: "Hebreus", chapters: 13 },
  { abbreviation: "Tg", name: "Tiago", chapters: 5 },
  { abbreviation: "1Pe", name: "1 Pedro", chapters: 5 },
  { abbreviation: "2Pe", name: "2 Pedro", chapters: 3 },
  { abbreviation: "1Jo", name: "1 João", chapters: 5 },
  { abbreviation: "2Jo", name: "2 João", chapters: 1 },
  { abbreviation: "3Jo", name: "3 João", chapters: 1 },
  { abbreviation: "Jd", name: "Judas", chapters: 1 },
  { abbreviation: "Ap", name: "Apocalipse", chapters: 22 },
];

const allBooks = [...oldTestamentBooks, ...newTestamentBooks];
type ReadingState = Record<string, Record<number, boolean>>;

function BookGrid({
  title,
  books,
  onSelect,
}: {
  title: string;
  books: Book[];
  onSelect: (book: Book) => void;
}) {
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
            className="w-full"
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

function BooksDrawer({
  selectedBook,
  open,
  onOpenChange,
  readChapters,
  onToggleChapter,
  expandedBook,
  onExpandedBookChange,
}: {
  selectedBook: Book | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  readChapters: ReadingState;
  onToggleChapter: (book: Book, chapter: number) => void;
  expandedBook: string;
  onExpandedBookChange: (book: string) => void;
}) {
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
      <DrawerContent className="mx-auto flex max-h-[85dvh] w-full max-w-xl flex-col rounded-t-4xl border border-zinc-200">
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
                      className="grid grid-cols-5 gap-2"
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

export default function Home() {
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
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-10 rounded-full bg-zinc-200/50 p-2 text-zinc-800 hover:bg-zinc-200/70 dark:bg-zinc-800/50 dark:text-zinc-200 dark:hover:bg-zinc-800/70"
                aria-label="Abrir menu"
                type="button"
              >
                <HugeiconsIcon
                  icon={Menu09Icon}
                  size={24}
                  color="currentColor"
                  strokeWidth={2}
                />
              </Button>
            </SheetTrigger>
            <SheetContent
              className="gap-0 px-4 pb-4 border border-transparent sm:px-6 sm:pb-6"
              showCloseButton={false}
            >
              <div className="flex h-12 items-center">
                <SheetClose asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-10 text-zinc-500"
                    aria-label="Voltar"
                    type="button"
                  >
                    <ChevronLeft size={32} className="size-8 shrink-0" />
                  </Button>
                </SheetClose>
              </div>
              <section
                aria-label="Perfil de Ecthon Almeida"
                className="flex flex-1 flex-col items-center justify-center text-center"
              >
                <div
                  aria-hidden="true"
                  className="relative mb-8 flex size-16 items-center justify-center rounded-full border-[3px] border-indigo-500"
                >
                  <Avatar className="size-full">
                    <AvatarImage src="/placeholder-user.jpg" />
                    <AvatarFallback className="font-bold">EA</AvatarFallback>
                  </Avatar>
                </div>
                <SheetHeader className="items-center gap-1 p-0 text-center">
                  <SheetTitle className="text-2xl font-bold tracking-tight">
                    Ecthon Almeida
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Perfil e código para adicionar amigos.
                  </SheetDescription>
                </SheetHeader>
                <p className="mt-3 text-xs text-muted-foreground">
                  Seu ID
                </p>
                <Button className="flex gap-2 items-center justify-between mt-1 select-all rounded-full bg-muted px-3 py-1 font-mono text-sm font-medium">
                  <code className="text-muted-foreground">
                    #090420
                  </code>
                  <HugeiconsIcon
                    icon={Copy01Icon}
                    size={20}
                    color="currentColor"
                    strokeWidth={2}
                    className="text-muted-foreground"
                  />
                </Button>
              </section>
              <SheetFooter className="gap-2 px-0 pb-0">
                <nav aria-label="Navegação principal">
                  <SheetClose asChild>
                    <a
                      href="#plano-de-leitura"
                      className="block rounded-lg px-3 py-2 text-center text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Plano de leitura
                    </a>
                  </SheetClose>
                </nav>
                <p className="text-center text-xs text-muted-foreground">
                  Disponível após implementar o login.
                </p>
                <Button variant="destructive" type="button" disabled>
                  Sair do aplicativo
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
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
