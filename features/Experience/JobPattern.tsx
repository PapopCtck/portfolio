import type { ReactNode } from "react";
import { cn } from "@ppaop/utils";

export type PatternVariant =
  | "diagonals"
  | "rings"
  | "steps"
  | "crosses"
  | "waves";

const range = (length: number) => Array.from({ length }, (_, i) => i);

/** Shared stroke props: faint lines plus one accent line per pattern. */
const line = {
  fill: "none",
  vectorEffect: "non-scaling-stroke",
  stroke: "currentColor",
  strokeOpacity: 0.16,
} as const;
const accent = {
  ...line,
  stroke: "var(--color-accent)",
  strokeOpacity: 0.7,
} as const;

const wavePoints = (
  baseline: number,
  amplitude: number,
  period: number,
  phase: number,
) =>
  range(101)
    .map((i) => {
      const x = i * 10;
      const y =
        baseline + amplitude * Math.sin((2 * Math.PI * x) / period + phase);
      return `${x},${y.toFixed(1)}`;
    })
    .join(" ");

type PatternSpec = {
  viewBox: string;
  /** Placement and fade on desktop; on mobile every pattern sits at the bottom. */
  className: string;
  shapes: ReactNode;
};

const PATTERNS: Record<PatternVariant, PatternSpec> = {
  diagonals: {
    viewBox: "0 0 440 200",
    className:
      "right-0 w-[38%] mask-[linear-gradient(90deg,transparent,#000_40%)]",
    shapes: (
      <>
        {range(35).map((i) => (
          <line
            key={i}
            x1={i * 16}
            y1={0}
            x2={i * 16 - 120}
            y2={200}
            {...line}
          />
        ))}
        <line x1={300} y1={0} x2={180} y2={200} {...accent} />
      </>
    ),
  },
  rings: {
    viewBox: "0 0 400 200",
    className:
      "left-0 w-[34%] mask-[linear-gradient(90deg,#000_50%,transparent)]",
    shapes: (
      <>
        {range(18).map((i) => (
          <circle key={i} cx={0} cy={200} r={30 + i * 22} {...line} />
        ))}
        <circle cx={0} cy={200} r={184} {...accent} />
      </>
    ),
  },
  steps: {
    viewBox: "0 0 400 200",
    className:
      "left-0 w-[36%] mask-[linear-gradient(90deg,#000_45%,transparent)]",
    shapes: (
      <>
        {range(14).map((i) => {
          const length = 40 + i * 37;
          const y = 10 + i * 14;
          return (
            <line
              key={i}
              x1={0}
              y1={y}
              x2={length > 340 ? length - 300 : length}
              y2={y}
              {...line}
            />
          );
        })}
        <polyline
          points="0,190 60,190 60,150 140,150 140,110 220,110 220,70 300,70 300,30 400,30"
          {...accent}
        />
      </>
    ),
  },
  crosses: {
    viewBox: "0 0 400 200",
    className:
      "right-0 w-[34%] mask-[linear-gradient(90deg,transparent,#000_40%)]",
    shapes: (
      <>
        {range(13).flatMap((col) =>
          range(7).map((row) => {
            const x = 6 + col * 30;
            const y = 10 + row * 30;
            return (
              <path
                key={`${col}-${row}`}
                d={`M${x} ${y}H${x + 8}M${x + 4} ${y - 4}V${y + 4}`}
                {...line}
              />
            );
          }),
        )}
        <line x1={0} y1={100} x2={400} y2={100} {...accent} />
      </>
    ),
  },
  waves: {
    viewBox: "0 0 1000 200",
    className:
      "left-0 w-full max-md:w-[220%]! mask-[linear-gradient(90deg,transparent,#000_30%,#000_70%,transparent)]",
    shapes: (
      <>
        {range(12).map((i) => (
          <polyline
            key={i}
            points={wavePoints(20 + i * 14, 18, 440, i * 0.35)}
            {...line}
          />
        ))}
        <polyline points={wavePoints(100, 26, 430, 1.25)} {...accent} />
      </>
    ),
  },
};

/** Decorative line art behind each experience row. */
export const JobPattern = ({ variant }: { variant: PatternVariant }) => {
  const { viewBox, className, shapes } = PATTERNS[variant];
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="none"
      className={cn(
        "text-paper pointer-events-none absolute top-0 z-0 h-full",
        "max-md:top-auto max-md:bottom-0 max-md:h-[170px] max-md:w-full max-md:opacity-55",
        className,
      )}
    >
      {shapes}
    </svg>
  );
};
