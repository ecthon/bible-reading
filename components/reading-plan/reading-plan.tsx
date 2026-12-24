"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ContrastIcon, Copy01Icon, FireIcon, Moon02Icon, Sun03Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { medals, medalProgress, type Medal } from "@/lib/medalhas";
import { PixDonation } from "@/components/reading-plan/pix-donation";
import { BibloLogo } from "@/components/biblo-logo";
import { Medals } from "@/components/reading-plan/medals";
import { Friends } from "@/components/reading-plan/friends";
import { BookGrid } from "@/components/reading-plan/book-grid";
import { HomeBanner } from "@/components/reading-plan/home-banner";
import { CycleCompleteCard } from "@/components/reading-plan/cycle-complete-card";
import { BooksDrawer } from "@/components/reading-plan/books-drawer";
import { AppMenu, type AppView } from "@/components/reading-plan/app-menu";
import { UserAvatar } from "@/components/user-avatar";
import type { AvatarStyle } from "@/lib/avatar";
import { Button } from "@/components/ui/button";
import {
  currentStreak,
  ReadingStats,
  ReadingStatsSummary,
} from "@/components/reading-plan/reading-stats";
import {
  newTestamentBooks,
  oldTestamentBooks,
  type Book,
  type ReadingState,
} from "@/lib/reading-plan";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  fetchCycles,
  fetchProgress,
  setChapterRead,
  type CycleSummary,
} from "@/lib/supabase/progress";
import { ensureProfile, type Profile } from "@/lib/supabase/profile";
import {
  applyQueue,
  enqueueMark,
  flushQueue,
  loadSnapshot,
  saveSnapshot,
} from "@/lib/offline-queue";

export function ReadingPlan() {
  const [open, setOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [expandedBook, setExpandedBook] = useState("");
  const [readChapters, setReadChapters] = useState<ReadingState>({});
  const [readDates, setReadDates] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [view, setView] = useState<AppView>("check");
  const [menuOpen, setMenuOpen] = useState(false);
  const [greeting, setGreeting] = useState("Olá");
  const [friendsCount, setFriendsCount] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [theme, setTheme] = useState<"auto" | "light" | "dark">("auto");
  const [newMedal, setNewMedal] = useState<Medal | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tagCopied, setTagCopied] = useState(false);
  const [cycles, setCycles] = useState<CycleSummary[]>([]);
  const [accent, setAccent] = useState("indigo");

  useEffect(() => {
    setStreak(currentStreak(readDates));
  }, [readDates]);

  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite");
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem("accent");
    if (saved) setAccent(saved);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
  }, [accent]);

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    if (saved === "light" || saved === "dark" || saved === "auto") {
      setTheme(saved);
    }
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      const current = window.localStorage.getItem("theme") ?? "auto";
      if (current === "auto") {
        document.documentElement.classList.toggle("dark", media.matches);
      }
    };
    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  function changeTheme(value: "auto" | "light" | "dark") {
    setTheme(value);
    window.localStorage.setItem("theme", value);
    const dark =
      value === "dark" ||
      (value === "auto" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  }

  async function changeAvatarStyle(value: AvatarStyle) {
    if (!supabase || !user || !profile) return;
    setProfile({ ...profile, avatar_style: value });
    await supabase.from("profiles").update({ avatar_style: value }).eq("id", user.id);
  }

  function changeAccent(value: string) {
    setAccent(value);
    window.localStorage.setItem("accent", value);
  }

  const configured = isSupabaseConfigured();
  const supabase = useMemo(
    () => (configured ? createClient() : null),
    [configured],
  );

  const loadProgress = useCallback(
    async (cycle = 1) => {
      if (!supabase) return;
      const { data } = await supabase.auth
        .getSession()
        .catch(() => ({ data: { session: null } }));
      const currentUser = data.session?.user ?? null;
      try {
        if (currentUser) await flushQueue(supabase).catch(() => 0);
        const progress = await fetchProgress(supabase, cycle);
        const state = currentUser
          ? applyQueue(progress.state, currentUser.id, cycle)
          : progress.state;
        setReadChapters(state);
        setReadDates(progress.readDates);
        if (currentUser) saveSnapshot(currentUser.id, cycle, state, progress.readDates);
        setCycles(await fetchCycles(supabase).catch(() => []));
        setSyncError(null);
      } catch {
        // Online mas falhando: provavel sessao expirada (401). Tenta renovar
        // uma vez; se nao der, encerra a sessao local e pede novo login em
        // vez de fingir que esta offline.
        if (currentUser && navigator.onLine) {
          const { data: refreshed } = await supabase.auth
            .refreshSession()
            .catch(() => ({ data: { session: null } }));
          if (refreshed.session) {
            try {
              const progress = await fetchProgress(supabase, cycle);
              const state = applyQueue(progress.state, currentUser.id, cycle);
              setReadChapters(state);
              setReadDates(progress.readDates);
              saveSnapshot(currentUser.id, cycle, state, progress.readDates);
              setCycles(await fetchCycles(supabase).catch(() => []));
              setSyncError(null);
              return;
            } catch {
              // cai pro aviso abaixo
            }
          }
          await supabase.auth.signOut({ scope: "local" }).catch(() => null);
          setUser(null);
          const snapshot = loadSnapshot(currentUser.id, cycle);
          if (snapshot) {
            setReadChapters(applyQueue(snapshot.state, currentUser.id, cycle));
            setReadDates(snapshot.readDates);
          }
          setSyncError(
            "Sua sessão expirou. Entre novamente para sincronizar seu progresso.",
          );
          return;
        }
        const snapshot = currentUser ? loadSnapshot(currentUser.id, cycle) : null;
        if (snapshot && currentUser) {
          setReadChapters(applyQueue(snapshot.state, currentUser.id, cycle));
          setReadDates(snapshot.readDates);
          setSyncError("Você está offline. Mostrando seu progresso salvo neste aparelho.");
        } else {
          setSyncError("Não consegui carregar seu progresso salvo.");
        }
      }
    },
    [supabase],
  );

  useEffect(() => {
    if (!supabase) return;
    const onOnline = () => {
      void flushQueue(supabase).then((remaining) => {
        if (remaining === 0) setSyncError(null);
      });
    };
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [supabase]);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      // O progresso carrega depois do perfil, ja no ciclo atual.
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (!session?.user) {
        setReadChapters({});
        setReadDates([]);
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase, loadProgress]);

  function selectBook(book: Book) {
    setSelectedBook(book);
    setExpandedBook(book.abbreviation);
    setOpen(true);
  }

  async function toggleChapter(book: Book, chapter: number) {
    const wasRead = readChapters[book.abbreviation]?.[chapter] ?? false;

    const nextState = {
      ...readChapters,
      [book.abbreviation]: {
        ...readChapters[book.abbreviation],
        [chapter]: !wasRead,
      },
    };
    if (!wasRead) {
      const unlockedNow = medals.find(
        (medal) =>
          !medalProgress(medal, readChapters).unlocked &&
          medalProgress(medal, nextState).unlocked,
      );
      if (unlockedNow) {
        setNewMedal(unlockedNow);
        setTimeout(() => setNewMedal(null), 6000);
      }
    }
    // Atualiza a tela na hora; se salvar falhar, volta atrás.
    setReadChapters(nextState);

    if (!wasRead) {
      setReadDates((current) => [...current, new Date().toISOString()]);
    } else {
      // Remove uma marca de hoje para a sequência refletir o desmarcar.
      setReadDates((current) => {
        const today = new Date().toDateString();
        const index = current.findIndex(
          (date) => new Date(date).toDateString() === today,
        );
        return index === -1
          ? current
          : [...current.slice(0, index), ...current.slice(index + 1)];
      });
    }
    if (!supabase || !user) return;

    try {
      await setChapterRead(
        supabase,
        user.id,
        book.abbreviation,
        chapter,
        !wasRead,
        profile?.current_cycle ?? 1,
      );
      setSyncError(null);
    } catch {
      enqueueMark({
        userId: user.id,
        book: book.abbreviation,
        chapter,
        read: !wasRead,
        cycle: profile?.current_cycle ?? 1,
      });
      setSyncError(
        "Sem conexão: marcação guardada neste aparelho e sincroniza quando a internet voltar.",
      );
    }
  }

  const totalRead = [...oldTestamentBooks, ...newTestamentBooks].reduce(
    (sum, book) =>
      sum +
      Object.values(readChapters[book.abbreviation] ?? {}).filter(Boolean)
        .length,
    0,
  );
  const totalChaptersCount = [
    ...oldTestamentBooks,
    ...newTestamentBooks,
  ].reduce((sum, book) => sum + book.chapters, 0);
  const percent = totalChaptersCount
    ? (totalRead / totalChaptersCount) * 100
    : 0;
  const completedBooks = [...oldTestamentBooks, ...newTestamentBooks].filter(
    (book) =>
      Object.values(readChapters[book.abbreviation] ?? {}).filter(Boolean)
        .length >= book.chapters,
  ).length;
  const percentLabel = percent
    .toFixed(percent < 10 && percent > 0 ? 1 : 0)
    .replace(".", ",");
  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ??
    user?.email ??
    "Visitante";
  const avatarUrl = user?.user_metadata?.avatar_url as string | undefined;
  const firstName = (() => {
    const meta = user?.user_metadata ?? {};
    const raw =
      (meta.given_name as string | undefined) ??
      (meta.first_name as string | undefined) ??
      (meta.full_name as string | undefined) ??
      profile?.display_name ??
      null;
    const first = raw?.trim().split(" ")[0];
    return first
      ? first.charAt(0).toUpperCase() + first.slice(1)
      : null;
  })();
  const medalsUnlocked = medals.filter(
    (medal) => medalProgress(medal, readChapters).unlocked,
  ).length;
  const titles: Record<AppView, { title: string; subtitle: React.ReactNode }> = {
    check: {
      title: firstName ? `${greeting}, ${firstName}` : `${greeting}!`,
      subtitle: "Marque os capítulos que você já leu",
    },
    estatisticas: {
      title: "Estatísticas",
      subtitle: !user
        ? "Seu progresso de leitura"
        : streak > 0
          ? (
              <span className="inline-flex items-center gap-1">
                <HugeiconsIcon icon={FireIcon} size={16} className="text-orange-500" />
                {streak} {streak === 1 ? "dia seguido" : "dias seguidos"} de leitura
              </span>
            )
          : "Comece sua sequência hoje",
    },
    medalhas: {
      title: "Medalhas",
      subtitle: `${medalsUnlocked} de ${medals.length} conquistadas`,
    },
    amigos: {
      title: "Amigos",
      subtitle:
        friendsCount === null
          ? "Leitura de quem você ama"
          : friendsCount === 0
            ? "Adicione um amigo pelo código"
            : `${friendsCount} ${friendsCount === 1 ? "amigo lendo" : "amigos lendo"} com você`,
    },
    perfil: { title: "Perfil", subtitle: "Seus dados e sua conta" },
    configuracoes: {
      title: "Configurações",
      subtitle: "Deixe o app do seu jeito",
    },
    sobre: { title: "Sobre", subtitle: "O app e quem fez" },
  };

  useEffect(() => {
    if (!supabase || !user) {
      setProfile(null);
      return;
    }
    ensureProfile(supabase, user)
      .then((loaded) => {
        if (loaded) {
          setProfile(loaded);
          try {
            window.localStorage.setItem(
              "biblo-profile-cache",
              JSON.stringify(loaded),
            );
          } catch {}
          void loadProgress(loaded.current_cycle ?? 1);
          return;
        }
        throw new Error("perfil indisponivel");
      })
      .catch(() => {
        // Offline: usa o perfil guardado no aparelho (ciclo certo).
        try {
          const cached = JSON.parse(
            window.localStorage.getItem("biblo-profile-cache") ?? "null",
          ) as Profile | null;
          if (cached && cached.id === user.id) {
            setProfile(cached);
            void loadProgress(cached.current_cycle ?? 1);
            return;
          }
        } catch {}
        setProfile(null);
        void loadProgress(1);
      });
  }, [supabase, user, loadProgress]);

  async function startNewCycle() {
    if (!supabase || !user || !profile) return;
    const next = profile.current_cycle + 1;
    const { data, error } = await supabase
      .from("profiles")
      .update({ current_cycle: next })
      .eq("id", user.id)
      .select("id, username, friend_code, current_cycle, display_name, avatar_url, avatar_style")
      .single();
    if (error || !data) {
      setSyncError("Não consegui começar o novo ciclo. Tente de novo.");
      return;
    }
    setProfile(data as Profile);
    setReadChapters({});
    setView("check");
    void loadProgress(next);
  }

  async function handleSignOut() {
    await supabase?.auth.signOut();
    setUser(null);
    setReadChapters({});
    setReadDates([]);
  }

  return (
    <main className="min-h-screen" data-accent={accent}>
      <div className="mx-auto w-full max-w-md px-4 py-8 sm:max-w-xl sm:px-6 md:max-w-2xl md:px-8 lg:py-12">
        <header className="flex w-full items-center gap-3">
          <button
            type="button"
            onClick={() => setView("perfil")}
            aria-label="Abrir perfil"
            className="shrink-0 rounded-full ring-1 ring-zinc-200/80 transition focus-visible:ring-2 dark:ring-zinc-800"
          >
            <UserAvatar
              src={avatarUrl}
              seed={user?.id ?? "visitante"}
              style={profile?.avatar_style}
              name={displayName}
              className="size-12"
            />
          </button>
          <div className="flex min-w-0 flex-col gap-0">
            <h1 className="truncate text-xl font-bold">
              {titles[view].title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {titles[view].subtitle}
            </p>
          </div>
          <div className="ml-auto">
          <AppMenu
            open={menuOpen}
            onOpenChange={setMenuOpen}
            user={user}
            view={view}
            onNavigate={setView}
            onSignOut={handleSignOut}
            percentLabel={percentLabel}
          />
          </div>
        </header>

        {view === "check" && <HomeBanner />}

        {!user && view === "check" && (
          <p className="mt-6 rounded-3xl bg-card p-4 text-sm">
            <a
              href="/login"
              className="font-medium underline underline-offset-4"
            >
              Entre ou crie uma conta
            </a>{" "}
            para salvar sua evolução e continuar de qualquer aparelho. Sem
            conta, as marcações valem só nesta visita.
          </p>
        )}
        {syncError && (
          <p className="mt-6 rounded-3xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">
            {syncError}
          </p>
        )}

        {view === "check" && (
          <>
            {user && profile && totalRead >= totalChaptersCount && (
              <CycleCompleteCard
                cycle={profile.current_cycle}
                onStartNext={startNewCycle}
              />
            )}
            {user && (
              <ReadingStatsSummary
                readChapters={readChapters}
                readDates={readDates}
              />
            )}
            <div
              id="check-de-leitura"
              className="mt-8 w-full rounded-3xl bg-card p-4 sm:p-6"
            >
              <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-[4px] bg-muted ring-1 ring-border" />
                  Não iniciado
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="accent-soft size-2.5 rounded-[4px]" />
                  Em progresso
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="accent-done size-2.5 rounded-[4px]" />
                  Concluído
                </span>
              </div>
              <div className="flex flex-col gap-6">
                <BookGrid
                  title="Antigo Testamento"
                  books={oldTestamentBooks}
                  readChapters={readChapters}
                  onSelect={selectBook}
                />
                <BookGrid
                  title="Novo Testamento"
                  books={newTestamentBooks}
                  readChapters={readChapters}
                  onSelect={selectBook}
                />
              </div>
            </div>
          </>
        )}

        {view === "estatisticas" &&
          (user ? (
            <ReadingStats readChapters={readChapters} readDates={readDates} />
          ) : (
            <p className="mt-6 rounded-3xl bg-card p-4 text-sm">
              <a
                href="/login"
                className="font-medium underline underline-offset-4"
              >
                Entre na sua conta
              </a>{" "}
              para ver suas estatísticas.
            </p>
          ))}

        {view === "medalhas" && (
          <section aria-label="Medalhas">
            <Medals readChapters={readChapters} />
          </section>
        )}

        {view === "amigos" &&
          (user && supabase ? (
            <Friends supabase={supabase} user={user} myProfile={profile} onFriendsCount={setFriendsCount} />
          ) : (
            <p className="mt-6 rounded-3xl bg-card p-4 text-sm">
              <a href="/login" className="font-medium underline underline-offset-4">
                Entre na sua conta
              </a>{" "}
              para adicionar amigos e acompanhar a leitura deles.
            </p>
          ))}

        {view === "perfil" && (
          <>
          <button
            type="button"
            onClick={() => setView("check")}
            className="mt-6 flex items-center gap-1 text-sm font-medium text-muted-foreground transition hover:text-foreground"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={1.8} />
            Voltar
          </button>
          <section className="mt-4 rounded-3xl bg-card p-5 text-center">
            <UserAvatar
              src={avatarUrl}
              seed={user?.id ?? "visitante"}
              style={profile?.avatar_style}
              name={displayName}
              className="mx-auto size-20"
            />
            <h2 className="mt-4 text-xl font-bold">{displayName}</h2>
            {user?.email && (
              <p className="mt-1 text-sm text-muted-foreground">{user.email}</p>
            )}
            {profile && (
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(`#${profile.friend_code ?? ""}`);
                  setTagCopied(true);
                  setTimeout(() => setTagCopied(false), 2000);
                }}
                className="accent-soft accent-text mt-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold" aria-label="Copiar código de amigo"
              >
                <span>{profile.friend_code ? `#${profile.friend_code}` : profile.username}</span>
                <HugeiconsIcon icon={tagCopied ? Tick02Icon : Copy01Icon} size={16} strokeWidth={1.8} />
              </button>
            )}
            {user && (
              <>
                {!avatarUrl && profile && (
                  <div className="mt-5">
                    <p className="text-sm font-semibold">Meu avatar</p>
                    <div className="mt-2 grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1">
                      {(
                        [
                          { value: "masculino", label: "Masculino" },
                          { value: "feminino", label: "Feminino" },
                        ] as const
                      ).map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => changeAvatarStyle(option.value)}
                          aria-pressed={profile.avatar_style === option.value}
                          className={`flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-xs font-medium transition ${
                            profile.avatar_style === option.value
                              ? "bg-card shadow-sm"
                              : "text-muted-foreground"
                          }`}
                        >
                          <UserAvatar
                            seed={user.id}
                            style={option.value}
                            name={option.label}
                            className="size-10"
                          />
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-5 grid grid-cols-3 gap-2 rounded-3xl bg-muted/40 px-2 py-4 text-center">
                  <div className="px-2 py-1">
                    <p className="font-bold tabular-nums accent-text">{percentLabel}%</p>
                    <p className="text-[11px] text-muted-foreground">
                      da Bíblia
                    </p>
                  </div>
                  <div className="px-2 py-1">
                    <p className="font-bold tabular-nums accent-text">{totalRead}</p>
                    <p className="text-[11px] text-muted-foreground">
                      capítulos
                    </p>
                  </div>
                  <div className="px-2 py-1">
                    <p className="font-bold tabular-nums accent-text">{completedBooks}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {completedBooks === 1 ? "livro lido" : "livros lidos"}
                    </p>
                  </div>
                </div>
                {cycles.length > 0 && (
                  <div className="mt-5 text-left">
                    <h3 className="text-sm font-bold">Suas jornadas</h3>
                    <div className="mt-2 flex flex-col gap-2">
                      {cycles.map((entry) => {
                        const complete = entry.chapters >= totalChaptersCount;
                        const year = entry.finishedAt
                          ? new Date(entry.finishedAt).getFullYear()
                          : "";
                        return (
                          <div
                            key={entry.cycle}
                            className="flex items-center justify-between rounded-2xl bg-muted/40 px-4 py-3 text-sm"
                          >
                            <span className="font-semibold">
                              Ciclo {entry.cycle}
                              {year ? ` · ${year}` : ""}
                            </span>
                            <span className="text-muted-foreground">
                              {complete
                                ? "Bíblia completa 🎉"
                                : entry.cycle === (profile?.current_cycle ?? 1)
                                  ? `${percentLabel}% lida`
                                  : `${entry.chapters} capítulos`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                <Button
                  variant="ghost"
                  type="button"
                  onClick={handleSignOut}
                  className="mt-6 h-11 w-full rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  Sair do aplicativo
                </Button>
              </>
            )}
            {!user && (
              <Button
                asChild
                type="button"
                className="mt-6 h-11 w-full rounded-full"
              >
                <a href="/login">Entrar ou criar conta</a>
              </Button>
            )}
          </section>
          </>
        )}

        {view === "configuracoes" && (
          <>
          <section className="mt-6 rounded-3xl bg-card p-5">
            <h2 className="font-semibold">Tema</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Automático segue o claro/escuro do aparelho.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-muted p-1">
              {(
                [
                  { value: "auto", label: "Automático", icon: ContrastIcon },
                  { value: "light", label: "Claro", icon: Sun03Icon },
                  { value: "dark", label: "Escuro", icon: Moon02Icon },
                ] as const
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => changeTheme(option.value)}
                  aria-pressed={theme === option.value}
                  aria-label={option.label}
                  title={option.label}
                  className={`flex h-11 items-center justify-center rounded-xl transition ${
                    theme === option.value
                      ? "bg-card shadow-sm"
                      : "text-muted-foreground"
                  }`}
                >
                  <HugeiconsIcon icon={option.icon} size={22} strokeWidth={1.8} />
                </button>
              ))}
            </div>
          </section>
          <section className="mt-4 rounded-3xl bg-card p-5">
            <h2 className="font-semibold">Cor de destaque</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Escolha a cor principal do app neste aparelho.
            </p>
            <div className="mt-4 flex gap-3">
              {[
                { value: "indigo", label: "Índigo", color: "#6366f1", tint: "#e0e7ff" },
                { value: "emerald", label: "Verde", color: "#10b981", tint: "#d1fae5" },
                { value: "amber", label: "Âmbar", color: "#f59e0b", tint: "#fef3c7" },
                { value: "rose", label: "Rosa", color: "#f43f5e", tint: "#ffe4e6" },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => changeAccent(option.value)}
                  aria-pressed={accent === option.value}
                  style={
                    accent === option.value
                      ? { backgroundColor: option.tint }
                      : undefined
                  }
                  className={`flex flex-col items-center gap-2 rounded-2xl px-3 py-3 text-xs font-medium transition ${
                    accent === option.value
                      ? "text-zinc-900"
                      : "hover:bg-muted/60"
                  }`}
                >
                  <span
                    className="size-8 rounded-full"
                    style={{ backgroundColor: option.color }}
                  />
                  {option.label}
                </button>
              ))}
            </div>
          </section>
          </>
        )}

        {view === "sobre" && (
          <section className="mt-6 rounded-3xl bg-card p-5">
            <h2 className="text-3xl"><BibloLogo /></h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Sua jornada pela Bíblia, capítulo a capítulo: check de
              leitura, medalhas, amigos e ciclos para reler sem perder o
              caminho já percorrido.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              O nome vem de <em>biblion</em>, "livro" em grego — a raiz da
              palavra Bíblia.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Feito por ecthon.
            </p>
            <PixDonation />
            <p className="mt-4 text-xs text-muted-foreground">
              Versão 1.0.0 ·{" "}
              <a
                href="/privacidade"
                className="font-medium underline underline-offset-4"
              >
                Política de privacidade
              </a>
            </p>
          </section>
        )}
      </div>
      {newMedal && (
        <button
          type="button"
          onClick={() => {
            setView("medalhas");
            setNewMedal(null);
          }}
          className="fixed inset-x-4 top-6 z-[100] mx-auto flex max-w-sm items-center gap-3 rounded-3xl bg-card p-3 text-left shadow-lg ring-1 ring-black/5 transition dark:ring-white/10"
          role="status"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={newMedal.imagem}
            alt={newMedal.nome}
            width={52}
            height={52}
            className="size-[52px] shrink-0 rounded-2xl object-cover"
          />
          <span>
            <span className="block text-sm font-bold">
              Nova medalha desbloqueada!
            </span>
            <span className="block text-sm text-muted-foreground">
              {newMedal.nome} · toque para ver
            </span>
          </span>
        </button>
      )}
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
