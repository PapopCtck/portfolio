import { cn } from "@ppaop/utils";

/** Mono caption like "(01)" that opens each section. */
export const SectionLabel = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => <p className={cn("label-mono text-muted m-0", className)}>{children}</p>;
