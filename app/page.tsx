import { HugeiconsIcon } from '@hugeicons/react'
import { Notification03Icon } from '@hugeicons/core-free-icons'
import Settings02Icon from '@hugeicons/core-free-icons/Settings02Icon';
import { Button } from '@/components/ui/button';

const oldTestamentBooks = [
  { abbreviation: 'Gn', name: 'Gênesis' },
  { abbreviation: 'Ex', name: 'Êxodo' },
  { abbreviation: 'Lv', name: 'Levítico' },
  { abbreviation: 'Nm', name: 'Números' },
  { abbreviation: 'Dt', name: 'Deuteronômio' },
  { abbreviation: 'Js', name: 'Josué' },
  { abbreviation: 'Jz', name: 'Juízes' },
  { abbreviation: 'Rt', name: 'Rute' },
  { abbreviation: '1Sm', name: '1 Samuel' },
  { abbreviation: '2Sm', name: '2 Samuel' },
  { abbreviation: '1Rs', name: '1 Reis' },
  { abbreviation: '2Rs', name: '2 Reis' },
  { abbreviation: '1Cr', name: '1 Crônicas' },
  { abbreviation: '2Cr', name: '2 Crônicas' },
  { abbreviation: 'Ed', name: 'Esdras' },
  { abbreviation: 'Ne', name: 'Neemias' },
  { abbreviation: 'Et', name: 'Ester' },
  { abbreviation: 'Jó', name: 'Jó' },
  { abbreviation: 'Sl', name: 'Salmos' },
  { abbreviation: 'Pv', name: 'Provérbios' },
  { abbreviation: 'Ec', name: 'Eclesiastes' },
  { abbreviation: 'Ct', name: 'Cânticos' },
  { abbreviation: 'Is', name: 'Isaías' },
  { abbreviation: 'Jr', name: 'Jeremias' },
  { abbreviation: 'Lm', name: 'Lamentações' },
  { abbreviation: 'Ez', name: 'Ezequiel' },
  { abbreviation: 'Dn', name: 'Daniel' },
  { abbreviation: 'Os', name: 'Oseias' },
  { abbreviation: 'Jl', name: 'Joel' },
  { abbreviation: 'Am', name: 'Amós' },
  { abbreviation: 'Ob', name: 'Obadias' },
  { abbreviation: 'Jn', name: 'Jonas' },
  { abbreviation: 'Mq', name: 'Miqueias' },
  { abbreviation: 'Na', name: 'Naum' },
  { abbreviation: 'Hc', name: 'Habacuque' },
  { abbreviation: 'Sf', name: 'Sofonias' },
  { abbreviation: 'Ag', name: 'Ageu' },
  { abbreviation: 'Zc', name: 'Zacarias' },
  { abbreviation: 'Ml', name: 'Malaquias' },
];

const newTestamentBooks = [
  { abbreviation: 'Mt', name: 'Mateus' },
  { abbreviation: 'Mc', name: 'Marcos' },
  { abbreviation: 'Lc', name: 'Lucas' },
  { abbreviation: 'Jo', name: 'João' },
  { abbreviation: 'At', name: 'Atos' },
  { abbreviation: 'Rm', name: 'Romanos' },
  { abbreviation: '1Co', name: '1 Coríntios' },
  { abbreviation: '2Co', name: '2 Coríntios' },
  { abbreviation: 'Gl', name: 'Gálatas' },
  { abbreviation: 'Ef', name: 'Efésios' },
  { abbreviation: 'Fp', name: 'Filipenses' },
  { abbreviation: 'Cl', name: 'Colossenses' },
  { abbreviation: '1Ts', name: '1 Tessalonicenses' },
  { abbreviation: '2Ts', name: '2 Tessalonicenses' },
  { abbreviation: '1Tm', name: '1 Timóteo' },
  { abbreviation: '2Tm', name: '2 Timóteo' },
  { abbreviation: 'Tt', name: 'Tito' },
  { abbreviation: 'Fm', name: 'Filemom' },
  { abbreviation: 'Hb', name: 'Hebreus' },
  { abbreviation: 'Tg', name: 'Tiago' },
  { abbreviation: '1Pe', name: '1 Pedro' },
  { abbreviation: '2Pe', name: '2 Pedro' },
  { abbreviation: '1Jo', name: '1 João' },
  { abbreviation: '2Jo', name: '2 João' },
  { abbreviation: '3Jo', name: '3 João' },
  { abbreviation: 'Jd', name: 'Judas' },
  { abbreviation: 'Ap', name: 'Apocalipse' },
];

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

        <div className="mt-8 w-full rounded-2xl border border-zinc-200 p-4 sm:p-6 dark:border-zinc-600">
          <section aria-labelledby="old-testament-heading">
            <h2 id="old-testament-heading" className="mb-3 font-semibold">
              Antigo Testamento
            </h2>
            <div className="grid grid-cols-5 gap-2">
              {oldTestamentBooks.map((book) => (
                <Button
                  key={book.abbreviation}
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full"
                  aria-label={book.name}
                  title={book.name}
                >
                  {book.abbreviation}
                </Button>
              ))}
            </div>
          </section>

          <section aria-labelledby="new-testament-heading" className="mt-6">
            <h2 id="new-testament-heading" className="mb-3 font-semibold">
              Novo Testamento
            </h2>
            <div className="grid grid-cols-5 gap-2">
              {newTestamentBooks.map((book) => (
                <Button
                  key={book.abbreviation}
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full"
                  aria-label={book.name}
                  title={book.name}
                >
                  {book.abbreviation}
                </Button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
