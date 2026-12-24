type BibloLogoProps = {
  className?: string;
};

/** Logo oficial do Biblo: versao preta no claro, branca no escuro. */
export function BibloLogo({ className }: BibloLogoProps) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-black.svg"
        alt="Biblo"
        className={`h-[1em] w-auto dark:hidden ${className ?? ""}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-white.svg"
        alt="Biblo"
        aria-hidden="true"
        className={`hidden h-[1em] w-auto dark:block ${className ?? ""}`}
      />
    </>
  );
}
