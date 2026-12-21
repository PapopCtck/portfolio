/**
 * The big statement in the values band, one entry per visual line.
 * `tone` sets the colour treatment; `from` is the side it slides in from.
 */
export const VALUE_LINES = [
  { text: "Real", tone: "solid", from: "left" },
  { text: "results.", tone: "solid", from: "left" },
  { text: "On time.", tone: "outline", from: "right" },
  { text: "Happy", tone: "accent", from: "left" },
  { text: "users.", tone: "accent", from: "left" },
] as const;

export const FOCUS_AREAS = [
  "Frontend architecture",
  "Design systems",
  "Monorepos",
  "Performance",
  "Workflow engines",
  "Fintech",
  "Carbon accounting",
  "Bangkok, TH",
] as const;

export const YEARS_OF_EXPERIENCE = "7+";
