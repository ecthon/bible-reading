import type { SupabaseClient } from "@supabase/supabase-js";
import { setChapterRead } from "@/lib/supabase/progress";
import type { ReadingState } from "@/lib/reading-plan";

export type PendingMark = {
  userId: string;
  book: string;
  chapter: number;
  read: boolean;
  cycle: number;
};

const QUEUE_KEY = "biblo-pending-marks";
const SNAPSHOT_KEY = "biblo-progress-snapshot";

export function loadQueue(): PendingMark[] {
  try {
    return JSON.parse(window.localStorage.getItem(QUEUE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function saveQueue(queue: PendingMark[]) {
  window.localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export function enqueueMark(mark: PendingMark) {
  const queue = loadQueue().filter(
    (item) =>
      !(
        item.userId === mark.userId &&
        item.book === mark.book &&
        item.chapter === mark.chapter &&
        item.cycle === mark.cycle
      ),
  );
  queue.push(mark);
  saveQueue(queue);
}

/** Envia a fila pendente; devolve quantas marcações restaram. */
export async function flushQueue(supabase: SupabaseClient): Promise<number> {
  let queue = loadQueue();
  for (const mark of [...queue]) {
    try {
      await setChapterRead(
        supabase,
        mark.userId,
        mark.book,
        mark.chapter,
        mark.read,
        mark.cycle,
      );
      queue = queue.filter((item) => item !== mark);
      saveQueue(queue);
    } catch {
      break;
    }
  }
  return queue.length;
}

/** Aplica as marcações pendentes sobre o estado vindo do servidor. */
export function applyQueue(state: ReadingState, userId: string, cycle: number): ReadingState {
  const next: ReadingState = { ...state };
  for (const mark of loadQueue()) {
    if (mark.userId !== userId || mark.cycle !== cycle) continue;
    next[mark.book] = { ...next[mark.book], [mark.chapter]: mark.read };
  }
  return next;
}

export function saveSnapshot(userId: string, cycle: number, state: ReadingState, readDates: string[]) {
  try {
    window.localStorage.setItem(
      SNAPSHOT_KEY,
      JSON.stringify({ userId, cycle, state, readDates }),
    );
  } catch {}
}

export function loadSnapshot(userId: string, cycle: number) {
  try {
    const raw = window.localStorage.getItem(SNAPSHOT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed.userId !== userId || parsed.cycle !== cycle) return null;
    return parsed as { state: ReadingState; readDates: string[] };
  } catch {
    return null;
  }
}
