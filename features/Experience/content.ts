import type { PatternVariant } from "./JobPattern";

/**
 * Desktop placement of each row's three blocks on the 12-column grid.
 * Rows alternate layouts to give the list a staggered, editorial rhythm.
 * Class strings are written out in full so Tailwind can find them.
 */
type RowLayout = {
  meta: string;
  badge?: string;
  summary: string;
  role: string;
};

export type Job = {
  company: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
  pattern: PatternVariant;
  layout: RowLayout;
};

export const JOBS: Job[] = [
  {
    company: "ThinkerFint",
    role: "Senior Frontend Developer",
    period: "Aug 2024 - Present",
    description:
      "Co-lead of the frontend team. Led Design System 2.0, moving from MUI to our own Mantine fork. Co-led the Thinker Core loan origination system and took the Thinker Workflow engine from POC to production on Next.js Server Components.",
    tags: ["Next.js", "Server Components", "Mantine", "Monorepo"],
    pattern: "diagonals",
    layout: {
      meta: "md:col-start-1 md:col-end-4",
      summary: "md:col-start-4 md:col-end-10",
      role: "md:col-start-10 md:col-end-13",
    },
  },
  {
    company: "Gideon One",
    role: "Full-stack Developer",
    period: "Aug 2022 - Jul 2024",
    description:
      "Frontend lead for Zplify, a carbon accounting SaaS. Set up the monorepo and team conventions, worked on performance across the app, and built REST endpoints and an Astro/Starlight docs site.",
    tags: ["React", "Go", "Node.js", "PostgreSQL", "Astro"],
    pattern: "rings",
    layout: {
      meta: "md:col-start-2 md:col-end-4",
      summary: "md:col-start-6 md:col-end-12",
      role: "md:col-start-4 md:col-end-6 md:text-left",
    },
  },
  {
    company: "Blockfint",
    role: "Frontend Developer",
    period: "Aug 2021 - Jul 2022",
    description:
      "Led frontend for CCXT, a carbon credit exchange. Rebuilt the core trading flows, added real-time WebSocket market feeds and handled high-precision numbers.",
    tags: ["React", "WebSocket", "Node.js"],
    pattern: "steps",
    layout: {
      meta: "md:col-start-1 md:col-end-4 md:self-end md:flex-col-reverse",
      summary: "md:col-start-7 md:col-end-13 md:items-end md:text-right",
      role: "md:col-start-4 md:col-end-7 md:text-left",
    },
  },
  {
    company: "M.I.A.X",
    role: "Frontend Developer",
    period: "Jan 2021 - Jul 2021",
    description:
      "Built the frontend for Robinhood Thailand’s video streaming platform with live chat and scheduling. Shipped in four months while mentoring two interns.",
    tags: ["React", "TypeScript", "Node.js", "AWS"],
    pattern: "crosses",
    layout: {
      meta: "md:col-start-3 md:col-end-5 md:items-end",
      badge: "md:self-end",
      summary: "md:col-start-5 md:col-end-11",
      role: "md:col-start-11 md:col-end-13",
    },
  },
  {
    company: "Almond Digital Group",
    role: "Frontend Developer",
    period: "Jun 2020 - Dec 2020",
    description:
      "Five overlapping projects in six months for Big C, Amway, Shell and SPU: LINE OA/LIFF apps, CMS tools, and React Native fixes that cut load times from minutes to seconds.",
    tags: ["React", "React Native", "LINE LIFF", "Node.js", "AWS"],
    pattern: "waves",
    layout: {
      meta: "md:col-start-1 md:col-end-4 md:self-end md:flex-row md:items-center md:gap-4",
      badge: "md:self-center",
      summary: "md:col-start-4 md:col-end-11",
      role: "md:col-start-11 md:col-end-13",
    },
  },
];
