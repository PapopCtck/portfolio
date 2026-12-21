import { SITE } from "@ppaop/config/site";
import { BangkokClock } from "./BangkokClock";
import { CvCard } from "./CvCard";
import { HeroBand } from "./HeroBand";
import { HeroName } from "./HeroName";

export const Hero = () => (
  <section
    aria-label="Intro"
    className="page-container relative pt-[clamp(28px,4vw,48px)] pb-[clamp(72px,8vw,112px)]"
  >
    <div className="label-mono text-subtle px-gutter relative z-10 mb-5 flex justify-between gap-4">
      <span>(00) Portfolio 2026</span>
      <span>N 13.75° / E 100.50°</span>
    </div>

    <HeroName />

    <div className="relative z-0 -mt-[clamp(14px,3.6vw,52px)]">
      <HeroBand />
    </div>
    <BangkokClock />

    <div className="reveal-stagger mt-[clamp(40px,5vw,72px)] grid grid-cols-1 items-end gap-y-6 md:grid-cols-12 md:gap-x-6">
      <p className="text-lead pl-gutter max-md:pr-gutter m-0 max-w-[680px] text-[clamp(20px,2.1vw,30px)] leading-tight font-light tracking-[-0.01em] md:col-span-7">
        {SITE.description}
      </p>
      <CvCard className="md:col-span-3 md:col-start-10" />
    </div>
  </section>
);
