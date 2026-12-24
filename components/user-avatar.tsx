"use client";

import { useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { notionAvatarDataUri, type AvatarStyle } from "@/lib/avatar";

type UserAvatarProps = {
  src?: string | null;
  seed: string;
  style?: AvatarStyle | null;
  name: string;
  className?: string;
};

/** Foto quando existe; senao, rostinho estilo Notion fixo da pessoa. */
export function UserAvatar({ src, seed, style, name, className }: UserAvatarProps) {
  const fallback = useMemo(
    () => notionAvatarDataUri(seed, style ?? "masculino"),
    [seed, style],
  );
  return (
    <Avatar className={className}>
      <AvatarImage
        src={src ?? fallback}
        alt={name}
        className={src ? undefined : "accent-soft dark:invert"}
      />
      <AvatarFallback className="accent-soft font-bold accent-text">
        {name.slice(0, 1).toUpperCase() || "?"}
      </AvatarFallback>
    </Avatar>
  );
}
