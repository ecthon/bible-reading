import { HugeiconsIcon } from "@hugeicons/react";
import Copy01Icon from "@hugeicons/core-free-icons/Copy01Icon";
import Menu09Icon from "@hugeicons/core-free-icons/Menu09Icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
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
import { ChevronLeft } from "lucide-react";

export function ProfileMenu() {
  return (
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
        className="gap-0 px-4 pb-4 border-none sm:px-6 sm:pb-6"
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
          <p className="mt-3 text-xs text-muted-foreground">Seu ID</p>
          <Button className="mt-1 flex items-center justify-between gap-2 select-all rounded-full bg-muted px-3 py-1 font-mono text-sm font-medium">
            <code className="text-muted-foreground">#090420</code>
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
  );
}
