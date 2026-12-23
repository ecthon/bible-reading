import Image from "next/image";

// Banners da tela inicial, exibidos abaixo do header.
// Por enquanto mostra só o primeiro; a lista já fica pronta
// para virar carrossel quando houver mais de um banner.
const banners = [
  {
    src: "/banners/banner-natal.png",
    alt: "…e o seu nome será: Maravilhoso Conselheiro, Deus Forte, Pai da Eternidade, Príncipe da Paz. Isaías 9:6b",
    width: 960,
    height: 347,
  },
];

export function HomeBanner() {
  const banner = banners[0];
  if (!banner) return null;

  return (
    <section aria-label="Banner" className="mt-6 overflow-hidden rounded-3xl">
      <Image
        src={banner.src}
        alt={banner.alt}
        width={banner.width}
        height={banner.height}
        priority
        className="h-auto w-full"
      />
    </section>
  );
}
