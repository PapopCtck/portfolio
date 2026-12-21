import { Grain } from "@ppaop/components/ui/Grain";
import { YEARS_OF_EXPERIENCE } from "./constants";

/** Shared placement: a vertical bar on desktop, a horizontal strip on phones. */
const BAR =
  "absolute top-0 left-gutter bottom-0 w-[clamp(64px,7vw,110px)] heat-gradient bg-size-[100%_240%] motion-safe:animate-bar-flow max-md:right-gutter max-md:bottom-auto max-md:h-16 max-md:w-auto max-md:bg-size-[240%_100%] max-md:[--heat-direction:90deg] max-md:motion-safe:animate-bar-flow-x";

export const YearsBar = () => (
  <div className="relative min-h-[150px] md:col-span-3 md:min-h-[clamp(240px,30vw,460px)]">
    <div
      aria-hidden="true"
      className={`${BAR} translate-x-2.5 opacity-55 blur-[28px] max-md:translate-x-0`}
    />
    <div aria-hidden="true" className={`${BAR} overflow-clip`}>
      <Grain id="years-grain" />
    </div>
    <p
      aria-hidden="true"
      className="text-muted md:text-vertical left-gutter absolute top-[78px] m-0 font-mono text-[10px] tracking-[0.14em] uppercase md:top-0 md:left-[calc(var(--spacing-gutter)+clamp(64px,7vw,110px)+12px)]"
    >
      Years of frontend work
    </p>
    <p className="font-display text-paper right-gutter md:left-gutter absolute top-[22px] m-0 text-[104px] leading-[0.8] font-bold tracking-[-0.04em] md:top-auto md:right-auto md:-bottom-[0.06em] md:text-[clamp(96px,11vw,168px)]">
      {YEARS_OF_EXPERIENCE}
      <span className="sr-only"> years of frontend work</span>
    </p>
  </div>
);
