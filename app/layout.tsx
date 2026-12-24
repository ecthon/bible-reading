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
  title: {
    default: "Biblo — Check de leitura da Bíblia",
    template: "%s | Biblo",
  },
  appleWebApp: { capable: true, title: "Biblo", statusBarStyle: "default" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  description:
    "Acompanhe sua leitura da Bíblia capítulo a capítulo, marque os capítulos concluídos, conquiste medalhas e leia com amigos.",
  metadataBase: new URL("https://www.usebiblo.com"),
  applicationName: "Biblo",
  authors: [{ name: "Biblo" }],
  creator: "Biblo",
  category: "education",
  keywords: [
    "check de leitura da Bíblia",
    "plano de leitura bíblica",
    "leitura da Bíblia",
    "Bíblia capítulo a capítulo",
    "acompanhar leitura bíblica",
    "Biblo",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Biblo — Check de leitura da Bíblia",
    description:
      "Acompanhe sua leitura da Bíblia, marque os capítulos concluídos, conquiste medalhas e leia com amigos.",
    url: "/",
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
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Biblo",
    alternateName: "Biblo — Check de leitura da Bíblia",
    url: "https://www.usebiblo.com",
    description:
      "Acompanhe sua leitura da Bíblia capítulo a capítulo e compartilhe o progresso com amigos.",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    inLanguage: "pt-BR",
  };

  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${jakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t==='dark'||((!t||t==='auto')&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}",
          }}
        />
        <PwaRegister />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
