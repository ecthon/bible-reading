import type { SupabaseClient } from "@supabase/supabase-js";
import type { ReadingState } from "@/lib/reading-plan";

export type ProgressRow = {
  book: string;
  chapter: number;
};

export async function fetchProgress(
  supabase: SupabaseClient,
): Promise<ReadingState> {
  const { data, error } = await supabase
    .from("reading_progress")
    .select("book, chapter");

  if (error) throw error;

  const state: ReadingState = {};
  for (const row of (data ?? []) as ProgressRow[]) {
    state[row.book] = { ...state[row.book], [row.chapter]: true };
  }
  return state;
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
      { onConflict: "user_id,book,chapter" },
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
