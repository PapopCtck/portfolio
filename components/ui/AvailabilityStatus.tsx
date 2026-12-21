import { cn } from "@ppaop/utils";

export const AvailabilityStatus = ({ className }: { className?: string }) => (
  <p className={cn("label-mono m-0 flex items-center gap-2", className)}>
    <span aria-hidden="true" className="bg-accent inline-block size-2" />
    Available for work
  </p>
);
