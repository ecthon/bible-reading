import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Biblo — sua jornada pela Bíblia",
    short_name: "Biblo",
    description:
      "Check de leitura da Bíblia capítulo a capítulo, com medalhas, amigos e ciclos.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f7f6",
    theme_color: "#111111",
    lang: "pt-BR",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
