import { SITE } from "@ppaop/config/site";

export const Footer = () => (
  <footer className="reveal-stagger border-paper px-gutter text-muted flex flex-wrap items-center justify-between gap-3 border-t pt-4 pb-6 font-mono text-[11px] tracking-[0.06em]">
    <span>
      © {new Date().getFullYear()} {SITE.name}. All rights reserved.
    </span>
    <span aria-hidden="true" className="barcode block h-4 w-24" />
    <a href="#top" className="inline-flex min-h-11 items-center uppercase">
      Back to top ↑
    </a>
  </footer>
);
