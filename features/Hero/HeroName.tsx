import { SITE } from "@ppaop/config/site";

const LINE = "block motion-safe:animate-line-in";
const DELAY_1 = "[animation-delay:100ms]";
const DELAY_2 = "[animation-delay:200ms]";

/**
 * The surname is hyphenated differently per breakpoint so it never overflows:
 * two lines on desktop, three on phones. Screen readers get the plain name.
 */
export const HeroName = () => (
  <h1 className="scroll-away font-display px-gutter relative z-10 m-0 text-[15.4vw] leading-[0.92] font-bold tracking-[-0.02em] uppercase md:w-5/6 md:text-[clamp(40px,8.2vw,124px)]">
    <span className="sr-only">{SITE.name}</span>
    <span aria-hidden="true">
      <span className={LINE}>Papop</span>
      <span className={`${LINE} ${DELAY_1} hidden md:block`}>Chattong-</span>
      <span className={`${LINE} ${DELAY_1} md:hidden`}>Chat-</span>
      <span className={`${LINE} ${DELAY_1} md:hidden`}>tong-</span>
      <span className={`${LINE} ${DELAY_2}`}>chaikul</span>
    </span>
  </h1>
);
