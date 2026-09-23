type EmblemProps = { size?: number; className?: string; title?: string };

/**
 * Brand emblem: a log's end-grain (growth rings) inside a rounded square,
 * with a carved "J" monogram. Same artwork as src/app/icon.svg.
 */
export function LogoEmblem({ size = 44, className, title }: EmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id="jwd-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5A3A24" />
          <stop offset="1" stopColor="#2E1D12" />
        </linearGradient>
        <clipPath id="jwd-clip">
          <rect width="64" height="64" rx="15" />
        </clipPath>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#jwd-bg)" />
      <g clipPath="url(#jwd-clip)" fill="none" stroke="#D9A86C" strokeLinecap="round">
        <circle cx="42" cy="44" r="7" strokeWidth="1.6" opacity="0.55" />
        <circle cx="42" cy="44" r="14" strokeWidth="1.4" opacity="0.42" />
        <circle cx="42" cy="44" r="21.5" strokeWidth="1.3" opacity="0.32" />
        <circle cx="42" cy="44" r="29.5" strokeWidth="1.2" opacity="0.24" />
        <circle cx="42" cy="44" r="38" strokeWidth="1.1" opacity="0.16" />
      </g>
      {/* J monogram */}
      <path
        d="M24 15.5h17M34.5 15.5v22.5c0 6.2-4 10-9.6 10-4 0-7-2.2-8.2-5.6"
        fill="none"
        stroke="#F6EBDD"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type LogoProps = { className?: string; compact?: boolean };

/** Emblem + wordmark lockup used in header and footer. */
export default function Logo({ className, compact = false }: LogoProps) {
  return (
    <span className={`logo ${className ?? ""}`}>
      <LogoEmblem size={compact ? 38 : 44} />
      <span className="logo__text">
        <span className="logo__name">Jayshree</span>
        <span className="logo__sub">Wood Decor</span>
      </span>
    </span>
  );
}
