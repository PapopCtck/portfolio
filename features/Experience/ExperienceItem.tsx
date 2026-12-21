import { cn } from "@ppaop/utils";
import type { Job } from "./content";
import { JobPattern } from "./JobPattern";
import { JobSummary } from "./JobSummary";

const MONO_META = "font-mono text-[13px] tracking-[0.04em] uppercase";

export const ExperienceItem = ({
  job,
  number,
}: {
  job: Job;
  number: number;
}) => {
  const { layout } = job;

  return (
    <li className="group/job reveal-stagger px-gutter border-line-strong hover:bg-accent/9 relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-y-2.5 overflow-clip border-t py-8 transition-colors duration-250 first:border-t-0 md:grid-cols-12 md:gap-x-6">
      <JobPattern variant={job.pattern} />

      <div
        className={cn(
          "relative flex flex-col gap-3 pt-0.5 md:row-start-1",
          layout.meta,
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "bg-accent font-display text-ink hidden self-start px-2.5 pt-2 pb-1.5 text-[34px] leading-none font-bold md:block",
            layout.badge,
          )}
        >
          {String(number).padStart(2, "0")}
        </span>
        <span className={MONO_META}>{job.period}</span>
      </div>

      <JobSummary
        company={job.company}
        description={job.description}
        tags={job.tags}
        className={cn("relative md:row-start-1", layout.summary)}
      />

      <span
        className={cn(
          MONO_META,
          "relative pt-2 text-right md:row-start-1",
          layout.role,
        )}
      >
        {job.role}
      </span>
    </li>
  );
};
