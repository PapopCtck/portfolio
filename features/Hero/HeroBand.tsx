import { Grain } from "@ppaop/components/ui/Grain";
import { HERO_BLOBS } from "./constants";

/** The animated colour band under the hero name. Purely decorative. */
export const HeroBand = () => (
  <div className="relative isolate h-[clamp(260px,30vw,440px)] overflow-clip bg-[#050101]">
    <div
      aria-hidden="true"
      className="motion-safe:animate-sway absolute -inset-[30%] blur-[90px]"
    >
      {HERO_BLOBS.map(({ animation, color, style }, index) => (
        <div
          key={index}
          className={`absolute rounded-full ${animation}`}
          style={{
            ...style,
            background: `radial-gradient(closest-side, ${color} 0%, transparent 100%)`,
          }}
        />
      ))}
    </div>
    <Grain id="hero-grain" />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_95%_at_50%_38%,rgba(0,0,0,0)_55%,rgba(0,0,0,0.55)_100%)]"
    />
    <span
      aria-hidden="true"
      className="label-mono absolute bottom-[calc(max(20%,48px)+12px)] left-[clamp(12px,2vw,24px)] tracking-[0.08em] text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.35)]"
    >
      Fig. 01 / BKK
    </span>
    <div className="bg-paper text-ink absolute inset-x-0 bottom-0 flex h-1/5 min-h-12 items-center gap-6 px-[clamp(12px,2vw,24px)]">
      <span className="label-mono hidden md:inline">
        Frontend / Design Systems
      </span>
      <span
        aria-hidden="true"
        className="barcode block h-[22px] w-[clamp(80px,12vw,180px)]"
      />
    </div>
  </div>
);
