import { cn } from "@ppaop/utils";

type MarqueeProps = {
  items: readonly string[];
  className?: string;
};

/**
 * Endless horizontal ticker. The list is rendered twice and shifted by half
 * its width; the copy is hidden from assistive tech.
 */
export const Marquee = ({ items, className }: MarqueeProps) => {
  const renderList = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="m-0 flex flex-none list-none p-0"
    >
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-7 pr-7 whitespace-nowrap"
        >
          {item}
          <span
            aria-hidden="true"
            className="bg-accent inline-block size-2.5 flex-none"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn("overflow-clip", className)}>
      <div className="motion-safe:animate-marquee flex w-max">
        {renderList(false)}
        {renderList(true)}
      </div>
    </div>
  );
};
