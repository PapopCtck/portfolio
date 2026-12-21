import { Marquee } from "@ppaop/components/ui/Marquee";
import { SectionLabel } from "@ppaop/components/ui/SectionLabel";
import { SITE } from "@ppaop/config/site";
import { cn } from "@ppaop/utils";
import { FOCUS_AREAS, VALUE_LINES } from "./constants";

import { YearsBar } from "./YearsBar";

const TONE_CLASS = {
  solid: "",
  outline: "text-stroke [-webkit-text-stroke-width:1.5px]",
  accent: "text-accent",
} as const;

export const Values = () => (
  <section
    aria-labelledby="values-heading"
    className="border-paper bg-ink relative overflow-clip border-t"
  >
    <div className="page-container pt-[clamp(72px,9vw,140px)] pb-[clamp(56px,7vw,96px)]">
      <div className="grid grid-cols-1 items-stretch gap-y-10 md:grid-cols-12 md:gap-x-6">
        <YearsBar />
        <div className="reveal-stagger pr-gutter max-md:pl-gutter flex flex-col justify-between gap-6 md:col-span-9">
          <SectionLabel className="leading-[1.6]">
            <span id="values-heading">What I care about</span>
          </SectionLabel>
          <p className="reveal-stagger font-display m-0 flex flex-col text-[clamp(30px,6vw,88px)] leading-[0.95] font-bold tracking-[-0.02em] uppercase">
            {VALUE_LINES.map(({ text, tone, from }) => (
              <span
                key={text}
                className={cn(
                  from === "left" ? "slide-left" : "slide-right",
                  TONE_CLASS[tone],
                )}
              >
                {text}
              </span>
            ))}
          </p>
          <div className="label-mono border-line text-subtle flex items-center justify-between gap-4 border-t pt-3.5">
            <span>{SITE.handle} / BKK / 2026</span>
            <span
              aria-hidden="true"
              className="barcode text-paper block h-5 w-[140px]"
            />
          </div>
        </div>
      </div>
    </div>
    <Marquee
      items={FOCUS_AREAS}
      className="reveal border-line font-display border-y py-[22px] text-[clamp(16px,1.8vw,24px)] font-semibold uppercase"
    />
    <div className="h-[clamp(72px,8vw,112px)]" />
  </section>
);
