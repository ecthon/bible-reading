import type { SupabaseClient, User } from "@supabase/supabase-js";
import type { AvatarStyle } from "@/lib/avatar";

export type Profile = {
  id: string;
  username: string;
  friend_code: string | null;
  current_cycle: number;
  display_name: string | null;
  avatar_url: string | null;
  avatar_style: AvatarStyle;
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

const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

/** Código de amigo estilo ID, ex.: E7C21 (exibido como #E7C21). */
export function generateFriendCode() {
  return Array.from({ length: 5 }, () =>
    CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)],
  ).join("");
}

export function normalizeFriendCode(raw: string) {
  return raw.replace(/^#/, "").trim().toUpperCase();
}

/** Garante o perfil e o código de amigo, gerando se preciso. */
export async function ensureProfile(
  supabase: SupabaseClient,
  user: User,
): Promise<Profile | null> {
  const { data: existing } = await supabase
    .from("profiles")
    .select("id, username, friend_code, current_cycle, display_name, avatar_url, avatar_style")
    .eq("id", user.id)
    .maybeSingle();
  if (existing) {
    const profile = existing as Profile;
    if (profile.friend_code) return profile;
    for (let attempt = 0; attempt < 8; attempt++) {
      const friend_code = generateFriendCode();
      const { data, error } = await supabase
        .from("profiles")
        .update({ friend_code })
        .eq("id", user.id)
        .select("id, username, friend_code, current_cycle, display_name, avatar_url, avatar_style")
        .single();
      if (!error && data) return data as Profile;
      if (error && !error.message.toLowerCase().includes("duplicate")) {
        return profile;
      }
    }
    return profile;
  }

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
        friend_code: generateFriendCode(),
      })
      .select("id, username, friend_code, current_cycle, display_name, avatar_url, avatar_style")
      .single();
    if (!error && data) return data as Profile;
    if (error && !error.message.toLowerCase().includes("duplicate")) {
      return null;
    }
  }
  return null;
}
