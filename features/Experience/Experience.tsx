import { SectionLabel } from "@ppaop/components/ui/SectionLabel";
import { JOBS } from "./content";
import { ExperienceItem } from "./ExperienceItem";

export const Experience = () => (
  <section
    id="work"
    aria-labelledby="work-heading"
    className="page-container scroll-mt-4"
  >
    <div className="border-paper relative isolate overflow-x-clip border-t pt-6 pb-[clamp(72px,8vw,112px)]">
      {/* Faint 12-column grid and oversized section number behind the list. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-[repeating-linear-gradient(90deg,rgba(242,242,242,0.05)_0_1px,transparent_1px_calc((100%+24px)/12))] mask-[linear-gradient(180deg,#000_0%,#000_70%,transparent_100%)] md:block"
      />
      <span
        aria-hidden="true"
        className="drift text-stroke font-display pointer-events-none absolute top-24 -right-[0.02em] -z-10 hidden text-[clamp(140px,26vw,380px)] leading-[0.8] font-bold select-none [--text-stroke-color:var(--color-outline)] md:block"
      >
        02
      </span>

      <div className="reveal-stagger px-gutter mb-[clamp(40px,5vw,72px)] grid grid-cols-1 gap-y-2.5 md:grid-cols-12 md:gap-x-6">
        <SectionLabel className="pt-2 md:col-span-3">
          (02) 2020 - Now
        </SectionLabel>
        <h2
          id="work-heading"
          className="font-display m-0 text-[clamp(40px,6.6vw,100px)] leading-[0.92] font-bold tracking-[-0.02em] uppercase md:col-span-9"
        >
          Previous
          <br />
          Work
        </h2>
      </div>

      <ol className="border-paper m-0 list-none border-y-2 p-0">
        {JOBS.map((job, index) => (
          <ExperienceItem key={job.company} job={job} number={index + 1} />
        ))}
      </ol>
    </div>
  </section>
);
