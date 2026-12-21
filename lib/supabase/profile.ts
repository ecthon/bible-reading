import type { SupabaseClient, User } from "@supabase/supabase-js";

export type Profile = {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
};

export function normalizeUsername(raw: string) {
  return raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_.]/g, "")
    .slice(0, 32);
}

function baseUsername(user: User) {
  const meta = user.user_metadata ?? {};
  const wanted =
    (meta.username as string | undefined) ??
    (meta.first_name as string | undefined) ??
    (meta.full_name as string | undefined) ??
    user.email?.split("@")[0] ??
    "leitor";
  const clean = normalizeUsername(wanted.split(" ")[0]);
  return clean.length >= 2 ? clean : "leitor";
}

/** Garante o perfil com tag estilo Discord (@usuario), gerando se preciso. */
export async function ensureProfile(
  supabase: SupabaseClient,
  user: User,
): Promise<Profile | null> {
  const { data: existing } = await supabase
    .from("profiles")
    .select("id, username, display_name, avatar_url")
    .eq("id", user.id)
    .maybeSingle();
  if (existing) return existing as Profile;

  const meta = user.user_metadata ?? {};
  const displayName =
    (meta.full_name as string | undefined) ?? user.email ?? null;
  const avatarUrl = (meta.avatar_url as string | undefined) ?? null;
  const base = baseUsername(user);

  for (let attempt = 0; attempt < 8; attempt++) {
    const username =
      attempt === 0
        ? base
        : `${base.slice(0, 27)}_${Math.floor(1000 + Math.random() * 9000)}`;
    const { data, error } = await supabase
      .from("profiles")
      .insert({
        id: user.id,
        username,
        display_name: displayName,
        avatar_url: avatarUrl,
      })
      .select("id, username, display_name, avatar_url")
      .single();
    if (!error && data) return data as Profile;
    if (error && !error.message.toLowerCase().includes("duplicate")) {
      return null;
    }
  }
  return null;
}
