import {
  codeSymbolPath,
  codeSymbolViewBox,
  glowPath,
  wavePaths,
  wavesViewBox,
} from "@/lib/brandArt";

type ArtProps = {
  className?: string;
  style?: React.CSSProperties;
  /** The og-image renderer has no CSS variables, so it passes the hex value. */
  color?: string;
  width?: number;
  height?: number;
};

/**
 * Decorative golden waves, fading out towards the left.
 * `variant` also namespaces the gradient ids, so use each one once per page.
 */
export function BrandWaves({
  variant,
  color = "var(--color-accent)",
  ...props
}: ArtProps & { variant: "hero" | "cta" | "og" }) {
  const lineId = `waves-line-${variant}`;
  const glowId = `waves-glow-${variant}`;

  return (
    <svg
      viewBox={`0 0 ${wavesViewBox.width} ${wavesViewBox.height}`}
      preserveAspectRatio="xMaxYMax slice"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id={lineId} gradientUnits="userSpaceOnUse" x1="50" y1="0" x2="900" y2="0">
          <stop offset="0" stopColor={color} stopOpacity="0" />
          <stop offset="0.5" stopColor={color} stopOpacity="0.3" />
          <stop offset="1" stopColor={color} stopOpacity="1" />
        </linearGradient>
        <radialGradient id={glowId} gradientUnits="userSpaceOnUse" cx="900" cy="300" r="330">
          <stop offset="0" stopColor={color} stopOpacity="0.5" />
          <stop offset="0.4" stopColor={color} stopOpacity="0.16" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={glowPath} fill={`url(#${glowId})`} />
      {wavePaths.map((wave) => (
        <path
          key={wave.d}
          d={wave.d}
          stroke={`url(#${lineId})`}
          strokeOpacity={wave.opacity}
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** Decorative </> from the LinkedIn cover. */
export function CodeSymbol({ color = "var(--color-accent)", ...props }: ArtProps) {
  return (
    <svg
      viewBox={`0 0 ${codeSymbolViewBox.width} ${codeSymbolViewBox.height}`}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path d={codeSymbolPath} stroke={color} strokeWidth="9" />
    </svg>
  );
}
