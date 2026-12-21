"use client";

import { useId, useState } from "react";
import { cn } from "@ppaop/utils";

type JobSummaryProps = {
  company: string;
  description: string;
  tags: string[];
  className?: string;
};

/**
 * Company name, description and tags. On phones the description is clamped
 * to two lines with a toggle; on desktop it is always shown in full.
 */
export const JobSummary = ({
  company,
  description,
  tags,
  className,
}: JobSummaryProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const descriptionId = useId();

  return (
    <div
      className={cn(
        "flex flex-col items-start gap-3 max-md:-order-1 max-md:col-span-full",
        className,
      )}
    >
      <h3 className="font-display group-hover/job:text-accent-hover m-0 text-[clamp(24px,2.9vw,42px)] leading-none font-semibold tracking-[-0.02em] uppercase transition-colors duration-250">
        {company}
      </h3>
      <p
        id={descriptionId}
        className={cn(
          "text-body m-0 max-w-[560px] text-base leading-normal md:line-clamp-none",
          !isOpen && "line-clamp-2",
        )}
      >
        {description}
      </p>
      <p className="label-mono text-muted m-0 leading-[1.6]">
        {tags.join(" · ")}
      </p>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={descriptionId}
        onClick={() => setIsOpen((open) => !open)}
        className="text-paper inline-flex min-h-11 cursor-pointer items-center border-0 bg-transparent p-0 font-mono text-xs tracking-[0.06em] uppercase md:hidden"
      >
        {isOpen ? "Less −" : "More +"}
      </button>
    </div>
  );
};
