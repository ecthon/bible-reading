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
): Promise<ProgressData> {
  // Pagina: o Supabase devolve no maximo 1000 linhas por consulta e a
  // Biblia tem 1189 capitulos — sem paginar, o progresso trava em ~84%.
  const rows: ProgressRow[] = [];
  const pageSize = 1000;
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabase
      .from("reading_progress")
      .select("book, chapter, read_at")
      .order("book")
      .order("chapter")
      .range(from, from + pageSize - 1);
    if (error) throw error;
    rows.push(...((data ?? []) as ProgressRow[]));
    if (!data || data.length < pageSize) break;
  }
  const data = rows;

  const state: ReadingState = {};
  const readDates: string[] = [];
  for (const row of (data ?? []) as ProgressRow[]) {
    state[row.book] = { ...state[row.book], [row.chapter]: true };
    if (row.read_at) readDates.push(row.read_at);
  }
  return { state, readDates };
}

export async function setChapterRead(
  supabase: SupabaseClient,
  userId: string,
  book: string,
  chapter: number,
  read: boolean,
) {
  if (read) {
    const { error } = await supabase.from("reading_progress").upsert(
      { user_id: userId, book, chapter },
      { onConflict: "user_id,book,chapter", ignoreDuplicates: true },
    );
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("reading_progress")
      .delete()
      .eq("user_id", userId)
      .eq("book", book)
      .eq("chapter", chapter);
    if (error) throw error;
  }
}
