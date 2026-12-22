type BibloLogoProps = {
  className?: string;
};

/**
 * Logo oficial do Biblo (imagem original, fundo transparente).
 * No tema escuro, inverte o preto para branco mantendo o ponto laranja.
 */
export function BibloLogo({ className }: BibloLogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/api/logo"
      alt="Biblo"
      className={`h-[1em] w-auto dark:[filter:invert(1)_hue-rotate(180deg)] ${className ?? ""}`}
    />
  );
}
