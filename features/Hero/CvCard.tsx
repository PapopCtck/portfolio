import { SITE } from "@ppaop/config/site";
import { cn } from "@ppaop/utils";

export const CvCard = ({ className }: { className?: string }) => (
  <a
    href={SITE.cvPath}
    download
    className={cn(
      "text-on-accent hover:text-on-accent motion-safe:animate-gradient-shift flex min-h-[140px] flex-col justify-between bg-[linear-gradient(125deg,var(--color-accent-hot)_0%,var(--color-accent)_30%,var(--color-accent-light)_50%,var(--color-accent)_70%,var(--color-accent-hot)_100%)] bg-size-[260%_260%] bg-position-[0%_30%] p-4 motion-safe:hover:[animation-duration:3s]",
      className,
    )}
  >
    <span className="flex justify-between font-mono text-xs tracking-[0.06em] uppercase">
      <span>(CV)</span>
      <span>PDF</span>
    </span>
    <span className="flex items-end justify-between gap-3">
      <span className="font-display text-[clamp(18px,1.6vw,22px)] leading-none font-bold uppercase">
        Download CV
      </span>
      <svg
        aria-hidden="true"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      >
        <path d="M12 4v15M5 12l7 7 7-7" />
      </svg>
    </span>
  </a>
);
