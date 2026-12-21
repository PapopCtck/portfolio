import { SectionLabel } from "@ppaop/components/ui/SectionLabel";
import { SITE, SOCIAL_LINKS } from "@ppaop/config/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { Footer } from "./Footer";

const MAILTO = `mailto:${SITE.email}`;

export const Contact = () => (
  <section
    id="contact"
    aria-labelledby="contact-heading"
    className="page-container scroll-mt-4"
  >
    <div className="reveal-stagger border-paper px-gutter grid grid-cols-1 gap-y-4 border-t pt-6 pb-[clamp(32px,4vw,48px)] md:grid-cols-12 md:gap-x-6">
      <SectionLabel className="pt-2 md:col-span-3">(03) Contact</SectionLabel>
      <h2
        id="contact-heading"
        className="font-display m-0 text-[clamp(28px,4.8vw,72px)] leading-[0.98] font-bold tracking-[-0.02em] text-balance uppercase md:col-span-9"
      >
        Let’s build something great together.
      </h2>
    </div>

    <div className="reveal-stagger px-gutter grid grid-cols-1 items-end gap-y-5 pb-[clamp(72px,8vw,112px)] md:grid-cols-12 md:gap-x-6">
      <div className="flex flex-col gap-3 md:col-span-4 md:col-start-4">
        <div className="border-line flex items-center justify-between gap-3 border-y py-1.5">
          <a
            href={MAILTO}
            className="flex min-h-11 items-center text-[clamp(18px,1.6vw,22px)] font-medium tracking-[-0.01em]"
          >
            {SITE.email}
          </a>
          <CopyEmailButton email={SITE.email} />
        </div>
        <a
          href={MAILTO}
          className="bg-accent font-display text-on-accent hover:text-on-accent flex min-h-16 items-center justify-between px-6 text-lg font-bold uppercase"
        >
          Contact Me
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="square"
          >
            <path d="M6 18L18 6M8 6h10v10" />
          </svg>
        </a>
      </div>

      <ul className="border-line m-0 list-none border-b p-0 text-lg font-medium md:col-span-3">
        {SOCIAL_LINKS.map(({ label, href }) => (
          <li key={label} className="border-line border-t">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-between"
            >
              {label}
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="label-mono text-muted m-0 leading-[1.6] md:col-span-2 md:text-right">
        Open to work
        <br />
        Hybrid · Remote
        <br />
        Bangkok, UTC+07:00
      </p>
    </div>

    <Footer />
  </section>
);
