import { AvailabilityStatus } from "@ppaop/components/ui/AvailabilityStatus";
import { NAV_LINKS, SITE } from "@ppaop/config/site";

export const Header = () => (
  <header className="page-container">
    <div className="border-paper px-gutter relative z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-y-1 border-b py-[18px] md:grid-cols-12 md:gap-x-6 md:gap-y-3">
      <a
        href="#top"
        className="font-display flex min-h-11 items-center text-lg font-bold tracking-[-0.01em] md:col-span-3"
      >
        {SITE.handle}
      </a>
      <p className="label-mono text-muted m-0 hidden leading-normal md:col-span-3 md:block">
        {SITE.role}
        <br />
        {SITE.location}
      </p>
      <nav
        aria-label="Main"
        className="order-3 col-span-full flex flex-wrap gap-6 text-[15px] font-medium md:order-none md:col-span-4"
      >
        {NAV_LINKS.map(({ index, label, href }) => (
          <a
            key={href}
            href={href}
            className="inline-flex min-h-11 items-center gap-1.5"
          >
            <span className="text-subtle font-mono text-[11px]">{index}</span>
            {label}
          </a>
        ))}
      </nav>
      <AvailabilityStatus className="justify-end md:col-span-2" />
    </div>
  </header>
);
