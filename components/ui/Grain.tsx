import { cn } from "@ppaop/utils";

type GrainProps = {
  /** Unique per page: SVG filter ids are global. */
  id: string;
  className?: string;
};

/** Animated film-grain overlay. Place inside a positioned, clipped parent. */
export const Grain = ({ id, className }: GrainProps) => (
  <svg
    aria-hidden="true"
    className={cn(
      "motion-safe:animate-grain pointer-events-none absolute -top-[30px] -left-[30px] h-[calc(100%+60px)] w-[calc(100%+60px)] opacity-75 mix-blend-soft-light",
      className,
    )}
  >
    <filter id={id}>
      <feTurbulence
        type="fractalNoise"
        baseFrequency="1.1"
        numOctaves={3}
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter={`url(#${id})`} />
  </svg>
);
