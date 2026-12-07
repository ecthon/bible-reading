import { HugeiconsIcon } from '@hugeicons/react'
import { Notification03Icon } from '@hugeicons/core-free-icons'
import Settings02Icon from '@hugeicons/core-free-icons/Settings02Icon';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto w-full max-w-md px-4 py-8 sm:max-w-xl sm:px-6 md:max-w-3xl md:px-8 lg:max-w-5xl lg:py-12">
        <header className="flex w-full items-center justify-between">
          <div className="flex flex-col gap-0">
            <h1 className="text-2xl font-bold">Plano de leitura</h1>
            <p className="text-muted-foreground">
              Continue seu plano de leitura anual
            </p>
          </div>
          <Button variant="ghost" className="size-10 rounded-full bg-zinc-200/50 p-2 text-zinc-800 hover:bg-zinc-200/70 dark:bg-zinc-800/50 dark:text-zinc-200 dark:hover:bg-zinc-800/70">
            <HugeiconsIcon icon={Settings02Icon} size={24} color="currentColor" strokeWidth={2} />
          </Button>
        </header>

        <div className="mt-8 flex w-full items-center justify-center rounded-2xl border border-dashed p-12">
          <h1>Banner</h1>
        </div>
      </div>
    </main>
  );
}
