import { createAvatar } from "@dicebear/core";
import { notionists } from "@dicebear/collection";

export type AvatarStyle = "masculino" | "feminino" | "neutro";

const MASCULINE_HAIR = [
  "variant01","variant03","variant05","variant06","variant07","variant09",
  "variant12","variant13","variant15","variant16","variant17","variant18",
  "variant19","variant20","variant21","variant22","variant24","variant25",
  "variant26","variant27","variant31","variant32","variant33","variant34",
  "variant35","variant38","variant40","variant42","variant44","variant49",
  "variant50","variant51","variant52","variant53","variant54","variant55",
  "variant56","variant60",
] as const;

const FEMININE_HAIR = [
  "variant02","variant04","variant08","variant10","variant11","variant23",
  "variant28","variant29","variant30","variant36","variant37","variant39",
  "variant41","variant43","variant45","variant46","variant47","variant48",
  "variant57","variant58","variant59","variant62","variant63",
] as const;

/** Rostinho estilo Notion (DiceBear notionists), fixo por pessoa. */
export function notionAvatarDataUri(seed: string, style: AvatarStyle = "neutro") {
  return createAvatar(notionists, {
    seed,
    ...(style === "masculino"
      ? { hair: [...MASCULINE_HAIR], beardProbability: 35 }
      : style === "feminino"
        ? { hair: [...FEMININE_HAIR], beardProbability: 0 }
        : {}),
    gestureProbability: 0,
    bodyIconProbability: 0,
  }).toDataUri();
}
