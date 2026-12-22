type BibloLogoProps = {
  className?: string;
};

/**
 * Logo do Biblo: "bibl" em minúsculas arredondadas + o "o" como selo
 * com o check nascendo da página do livro e o pontinho laranja.
 * As letras usam currentColor, então a logo acompanha o tema.
 */
export function BibloLogo({ className }: BibloLogoProps) {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold lowercase tracking-tight ${className ?? ""}`}
      aria-label="Biblo"
      role="img"
    >
      <span aria-hidden="true">bibl</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="ml-[0.04em] size-[0.82em] translate-y-[0.08em]"
      >
        <circle cx="50" cy="50" r="50" fill="currentColor" />
        <path
          d="M24 34 L24 66 Q38 58 47 69 L76 32"
          fill="none"
          stroke="#ffffff"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="82" cy="27" r="8" fill="#f97316" />
      </svg>
    </span>
  );
}
