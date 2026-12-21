"use client";

import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@/components/ui/drawer";
import { allBooks, type ReadingState } from "@/lib/reading-plan";
import { medals, medalProgress } from "@/lib/medalhas";
import { normalizeFriendCode, type Profile } from "@/lib/supabase/profile";

type Friendship = {
  requester_id: string;
  addressee_id: string;
  status: "pending" | "accepted";
};

type FriendEntry = {
  profile: Profile;
  friendship: Friendship;
  state: ReadingState;
};

const totalChapters = allBooks.reduce((sum, book) => sum + book.chapters, 0);

function stats(state: ReadingState) {
  const read = Object.values(state).reduce(
    (sum, chapters) => sum + Object.keys(chapters).length,
    0,
  );
  const books = allBooks.filter(
    (book) => Object.keys(state[book.abbreviation] ?? {}).length >= book.chapters,
  ).length;
  const unlocked = medals.filter(
    (medal) => medalProgress(medal, state).unlocked,
  );
  return {
    read,
    books,
    unlocked,
    percent: totalChapters ? (read / totalChapters) * 100 : 0,
  };
}

function percentLabel(percent: number) {
  return percent
    .toFixed(percent < 10 && percent > 0 ? 1 : 0)
    .replace(".", ",");
}

export function Friends({
  supabase,
  user,
  myProfile,
}: {
  supabase: SupabaseClient;
  user: User;
  myProfile: Profile | null;
}) {
  const [tag, setTag] = useState("");
  const [found, setFound] = useState<Profile | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [requests, setRequests] = useState<FriendEntry[]>([]);
  const [friends, setFriends] = useState<FriendEntry[]>([]);
  const [selected, setSelected] = useState<FriendEntry | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    const { data: rows } = await supabase
      .from("friendships")
      .select("requester_id, addressee_id, status")
      .or(`requester_id.eq.${user.id},addressee_id.eq.${user.id}`);
    const list = (rows ?? []) as Friendship[];
    const otherIds = list.map((f) =>
      f.requester_id === user.id ? f.addressee_id : f.requester_id,
    );
    const { data: profiles } = otherIds.length
      ? await supabase
          .from("profiles")
          .select("id, username, friend_code, display_name, avatar_url")
          .in("id", otherIds)
      : { data: [] };
    const byId = new Map(
      ((profiles ?? []) as Profile[]).map((p) => [p.id, p]),
    );

    const entries: FriendEntry[] = [];
    for (const friendship of list) {
      const otherId =
        friendship.requester_id === user.id
          ? friendship.addressee_id
          : friendship.requester_id;
      const profile = byId.get(otherId);
      if (!profile) continue;
      let state: ReadingState = {};
      if (friendship.status === "accepted") {
        const { data: progress } = await supabase.rpc("friend_progress", {
          friend_id: otherId,
        });
        for (const row of (progress ?? []) as { book: string; chapter: number }[]) {
          state[row.book] = { ...(state[row.book] ?? {}), [row.chapter]: true };
        }
      }
      entries.push({ profile, friendship, state });
    }
    setRequests(
      entries.filter(
        (e) =>
          e.friendship.status === "pending" &&
          e.friendship.addressee_id === user.id,
      ),
    );
    setFriends(
      entries
        .filter((e) => e.friendship.status === "accepted")
        .sort((a, b) =>
          (a.profile.display_name ?? a.profile.username).localeCompare(
            b.profile.display_name ?? b.profile.username,
          ),
        ),
    );
  }, [supabase, user.id]);

  useEffect(() => {
    load();
  }, [load]);

  async function search() {
    setMessage(null);
    setFound(null);
    const code = normalizeFriendCode(tag);
    if (!/^[A-Z0-9]{5}$/.test(code)) {
      setMessage("Digite o código completo, ex.: #E7C21");
      return;
    }
    if (myProfile?.friend_code && code === myProfile.friend_code) {
      setMessage("Esse é o seu próprio código 🙂");
      return;
    }
    const { data } = await supabase
      .from("profiles")
      .select("id, username, friend_code, display_name, avatar_url")
      .eq("friend_code", code)
      .maybeSingle();
    if (!data) {
      setMessage("Não encontramos esse código. Confere com seu amigo.");
      return;
    }
    setFound(data as Profile);
  }

  async function sendRequest() {
    if (!found) return;
    setBusy(true);
    const { error } = await supabase.from("friendships").insert({
      requester_id: user.id,
      addressee_id: found.id,
      status: "pending",
    });
    setBusy(false);
    if (error) {
      setMessage("Vocês já têm um pedido ou amizade entre si.");
      return;
    }
    setMessage(`Pedido enviado para ${found.display_name ?? "seu amigo"}.`);
    setFound(null);
    setTag("");
    load();
  }

  async function respond(entry: FriendEntry, accept: boolean) {
    if (accept) {
      await supabase
        .from("friendships")
        .update({ status: "accepted" })
        .eq("requester_id", entry.friendship.requester_id)
        .eq("addressee_id", entry.friendship.addressee_id);
    } else {
      await supabase
        .from("friendships")
        .delete()
        .eq("requester_id", entry.friendship.requester_id)
        .eq("addressee_id", entry.friendship.addressee_id);
    }
    load();
  }

  async function remove(entry: FriendEntry) {
    await supabase
      .from("friendships")
      .delete()
      .eq("requester_id", entry.friendship.requester_id)
      .eq("addressee_id", entry.friendship.addressee_id);
    setSelected(null);
    load();
  }

  function personRow(profile: Profile, subtitle: string) {
    return (
      <div className="flex min-w-0 items-center gap-3">
        <Avatar className="size-11 shrink-0">
          {profile.avatar_url && <AvatarImage src={profile.avatar_url} />}
          <AvatarFallback className="accent-soft text-sm font-bold accent-text">
            {(profile.display_name ?? profile.username).slice(0, 1).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate font-semibold">
            {profile.display_name ?? profile.username}
          </p>
          <p className="truncate text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </div>
    );
  }

  const selectedStats = selected ? stats(selected.state) : null;

  return (
    <section aria-label="Amigos" className="mt-6 flex flex-col gap-4">
      {myProfile && (
        <div className="rounded-3xl bg-card p-4 sm:p-5">
          <h2 className="font-bold">Seu código de amigo</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Passe esse código pra alguém te adicionar.
          </p>
          <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-muted/60 p-3">
            <span className="min-w-0 truncate text-lg font-bold">{myProfile.friend_code ? `#${myProfile.friend_code}` : "gerando…"}</span>
            <Button
              type="button"
              className="accent-solid h-10 shrink-0 rounded-full px-4"
              onClick={async () => {
                await navigator.clipboard.writeText(`#${myProfile.friend_code ?? ""}`);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? "Copiado ✓" : "Copiar"}
            </Button>
          </div>
        </div>
      )}
      <div className="rounded-3xl bg-card p-4 sm:p-5">
        <h2 className="font-bold">Adicionar amigo</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Peça o código do seu amigo e digite aqui.
        </p>
        <div className="mt-3 flex gap-2">
          <input
            className="h-11 min-w-0 flex-1 rounded-full bg-muted/70 px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Ex.: #E7C21"
            value={tag}
            onChange={(event) => setTag(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && search()}
            autoCapitalize="none"
            autoCorrect="off"
          />
          <Button type="button" className="accent-solid h-11 shrink-0 rounded-full px-5" onClick={search}>
            Buscar
          </Button>
        </div>
        {message && <p className="mt-3 text-sm text-muted-foreground">{message}</p>}
        {found && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-muted/60 p-3">
            {personRow(found, found.friend_code ? `#${found.friend_code}` : found.username)}
            <Button
              type="button"
              className="accent-solid h-10 shrink-0 rounded-full px-4"
              disabled={busy}
              onClick={sendRequest}
            >
              Adicionar
            </Button>
          </div>
        )}
      </div>

      {requests.length > 0 && (
        <div className="rounded-3xl bg-card p-4 sm:p-5">
          <h2 className="font-bold">Pedidos recebidos</h2>
          <div className="mt-3 flex flex-col gap-3">
            {requests.map((entry) => (
              <div
                key={entry.profile.id}
                className="flex items-center justify-between gap-3"
              >
                {personRow(entry.profile, `${entry.profile.friend_code ? `#${entry.profile.friend_code}` : entry.profile.username} quer acompanhar sua leitura`)}
                <div className="flex shrink-0 gap-2">
                  <Button
                    type="button"
                    className="accent-solid h-10 rounded-full px-4"
                    onClick={() => respond(entry, true)}
                  >
                    Aceitar
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-10 rounded-full px-3 text-muted-foreground"
                    onClick={() => respond(entry, false)}
                  >
                    Recusar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="px-1 font-bold">Seus amigos</h2>
        {friends.length === 0 ? (
          <p className="mt-2 px-1 text-sm text-muted-foreground">
            Nenhum amigo ainda. Compartilhe seu código e acompanhem a leitura juntos.
          </p>
        ) : (
          <div className="mt-3 flex flex-col gap-2">
            {friends.map((entry) => {
              const s = stats(entry.state);
              return (
                <button
                  key={entry.profile.id}
                  type="button"
                  onClick={() => setSelected(entry)}
                  className="rounded-2xl bg-card px-4 py-3 text-left transition hover:bg-muted/60"
                >
                  <div className="flex items-center justify-between gap-3">
                    {personRow(
                      entry.profile,
                      `${entry.profile.friend_code ? `#${entry.profile.friend_code}` : entry.profile.username} · ${s.unlocked.length} de 24 medalhas`,
                    )}
                    <span className="shrink-0 font-bold tabular-nums accent-text">
                      {percentLabel(s.percent)}%
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="accent-bar h-full rounded-full"
                      style={{ width: `${Math.min(100, s.percent)}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <Drawer open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DrawerContent className="border-none rounded-t-3xl">
          {selected && selectedStats && (
            <div className="mx-auto w-full max-w-md px-5 pb-8 pt-2 text-center">
              <Avatar className="mx-auto size-20">
                {selected.profile.avatar_url && (
                  <AvatarImage src={selected.profile.avatar_url} />
                )}
                <AvatarFallback className="accent-soft text-xl font-bold accent-text">
                  {(selected.profile.display_name ?? selected.profile.username)
                    .slice(0, 1)
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <DrawerTitle className="mt-4 text-xl font-bold">
                {selected.profile.display_name ?? `${selected.profile.friend_code ? `#${selected.profile.friend_code}` : selected.profile.username}`}
              </DrawerTitle>
              <DrawerDescription className="mt-1 text-sm text-muted-foreground">
                {selected.profile.friend_code ? `#${selected.profile.friend_code}` : selected.profile.username}
              </DrawerDescription>
              <div className="mt-5 grid grid-cols-3 gap-2 rounded-3xl bg-muted/40 px-2 py-4 text-center">
                <div className="px-2 py-1">
                  <p className="font-bold tabular-nums accent-text">
                    {percentLabel(selectedStats.percent)}%
                  </p>
                  <p className="text-[11px] text-muted-foreground">da Bíblia</p>
                </div>
                <div className="px-2 py-1">
                  <p className="font-bold tabular-nums accent-text">{selectedStats.read}</p>
                  <p className="text-[11px] text-muted-foreground">capítulos</p>
                </div>
                <div className="px-2 py-1">
                  <p className="font-bold tabular-nums accent-text">{selectedStats.books}</p>
                  <p className="text-[11px] text-muted-foreground">livros lidos</p>
                </div>
              </div>
              {selectedStats.unlocked.length > 0 ? (
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {selectedStats.unlocked.map((medal) => (
                    <div key={medal.id} className="text-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={medal.imagem}
                        alt={medal.nome}
                        className="mx-auto size-14 rounded-2xl object-cover"
                      />
                      <p className="mt-1 truncate text-[11px] font-medium">{medal.nome}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5">
                  <div className="flex justify-center gap-3">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="size-14 rounded-full border-2 border-dashed border-muted-foreground/30"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Ainda sem medalhas — a primeira está a caminho.
                  </p>
                </div>
              )}
              <Button
                type="button"
                variant="ghost"
                className="mt-6 h-11 w-full rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => remove(selected)}
              >
                Remover amigo
              </Button>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </section>
  );
}
