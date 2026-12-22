import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PwaRegister } from "@/components/pwa-register";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Biblo",
  appleWebApp: { capable: true, title: "Biblo", statusBarStyle: "default" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  description:
    "Biblo — sua jornada pela Bíblia, capítulo a capítulo. Check de leitura, medalhas, amigos e ciclos.",
  metadataBase: new URL("https://www.usebiblo.com"),
  openGraph: {
    title: "Biblo — sua jornada pela Bíblia",
    description:
      "Marque os capítulos que você já leu, acompanhe seu progresso, conquiste medalhas e leia com amigos.",
    url: "https://www.usebiblo.com",
    siteName: "Biblo",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: "Biblo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Biblo — sua jornada pela Bíblia",
    description:
      "Marque os capítulos que você já leu, acompanhe seu progresso, conquiste medalhas e leia com amigos.",
    images: ["/api/og"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${jakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><PwaRegister />{children}</body>
    </html>
  );
}
