import type { SupabaseClient } from "@supabase/supabase-js";
import type { ReadingState } from "@/lib/reading-plan";

export type ProgressRow = {
  book: string;
  chapter: number;
  read_at: string | null;
};

export type ProgressData = {
  state: ReadingState;
  readDates: string[];
};

export async function fetchProgress(
  supabase: SupabaseClient,
  cycle = 1,
): Promise<ProgressData> {
  // Pagina: o Supabase devolve no maximo 1000 linhas por consulta e a
  // Biblia tem 1189 capitulos — sem paginar, o progresso trava em ~84%.
  const rows: ProgressRow[] = [];
  const pageSize = 1000;
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabase
      .from("reading_progress")
      .select("book, chapter, read_at")
      .eq("cycle", cycle)
      .order("book")
      .order("chapter")
      .range(from, from + pageSize - 1);
    if (error) throw error;
    rows.push(...((data ?? []) as ProgressRow[]));
    if (!data || data.length < pageSize) break;
  }
  const data = rows;

  const state: ReadingState = {};
  for (const row of data) {
    state[row.book] = { ...state[row.book], [row.chapter]: true };
  }
  const readDates: string[] = [];
  for (let from = 0; ; from += pageSize) {
    const { data: dates, error } = await supabase
      .from("reading_progress")
      .select("read_at")
      .order("read_at")
      .range(from, from + pageSize - 1);
    if (error) throw error;
    for (const row of (dates ?? []) as { read_at: string | null }[]) {
      if (row.read_at) readDates.push(row.read_at);
    }
    if (!dates || dates.length < pageSize) break;
  }
  return { state, readDates };
}

export async function setChapterRead(
  supabase: SupabaseClient,
  userId: string,
  book: string,
  chapter: number,
  read: boolean,
  cycle = 1,
) {
  if (read) {
    const { error } = await supabase.from("reading_progress").upsert(
      { user_id: userId, book, chapter, cycle },
      { onConflict: "user_id,cycle,book,chapter", ignoreDuplicates: true },
    );
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("reading_progress")
      .delete()
      .eq("user_id", userId)
      .eq("book", book)
      .eq("chapter", chapter)
      .eq("cycle", cycle);
    if (error) throw error;
  }
}

export type CycleSummary = {
  cycle: number;
  chapters: number;
  startedAt: string | null;
  finishedAt: string | null;
};

/** Resumo de cada ciclo (jornadas) do usuario logado. */
export async function fetchCycles(
  supabase: SupabaseClient,
): Promise<CycleSummary[]> {
  const byCycle = new Map<number, CycleSummary>();
  const pageSize = 1000;
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabase
      .from("reading_progress")
      .select("cycle, read_at")
      .order("cycle")
      .order("read_at")
      .range(from, from + pageSize - 1);
    if (error) throw error;
    for (const row of (data ?? []) as { cycle: number; read_at: string | null }[]) {
      const entry = byCycle.get(row.cycle) ?? {
        cycle: row.cycle,
        chapters: 0,
        startedAt: row.read_at,
        finishedAt: row.read_at,
      };
      entry.chapters += 1;
      if (row.read_at) {
        if (!entry.startedAt || row.read_at < entry.startedAt) entry.startedAt = row.read_at;
        if (!entry.finishedAt || row.read_at > entry.finishedAt) entry.finishedAt = row.read_at;
      }
      byCycle.set(row.cycle, entry);
    }
    if (!data || data.length < pageSize) break;
  }
  return [...byCycle.values()].sort((a, b) => a.cycle - b.cycle);
}
