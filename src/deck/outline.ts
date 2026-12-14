import type { PartId } from "./config";

export interface SlideMeta {
  key: string;
  part: PartId;
  title: string;
  /** Full-bleed slides (cover, chapter openers) get no page padding. */
  bleed?: boolean;
}

// The order of this list is the order of the talk.
export const OUTLINE: SlideMeta[] = [
  { key: "cover", part: 0, title: "Idea to paying customers", bleed: true },
  { key: "story", part: 0, title: "Two weeks ago an idea, today live" },

  { key: "p1-chapter", part: 1, title: "Part 1: Research", bleed: true },
  { key: "problem", part: 1, title: "The problem (drag the photo)" },
  { key: "competitors", part: 1, title: "Find the competitors" },
  { key: "market-map", part: 1, title: "Does one company own the market?" },
  { key: "gaps", part: 1, title: "Find the gap" },
  { key: "search", part: 1, title: "What people search (keywords, trends)" },
  { key: "go", part: 1, title: "Go or no-go" },
  { key: "name", part: 1, title: "Name it, grab the domain" },

  { key: "p2-chapter", part: 2, title: "Part 2: Build", bleed: true },
  { key: "stack", part: 2, title: "Choose the stack" },
  { key: "workbench", part: 2, title: "Our workbench (the tools)" },
  { key: "build-day", part: 2, title: "Two days on Bitbucket" },
  { key: "site-tour", part: 2, title: "What two days built (live site)" },
  { key: "pay-secure", part: 2, title: "Payments and security" },
  { key: "test", part: 2, title: "Test and debug with agents" },

  { key: "p3-chapter", part: 3, title: "Part 3: Launch", bleed: true },
  { key: "deploy", part: 3, title: "One-command deploy" },
  { key: "launch-ready", part: 3, title: "Launch-ready checklist" },
  { key: "free-tools", part: 3, title: "Free tools for Google (live)" },
  { key: "marketing", part: 3, title: "Marketing made with code" },
  { key: "agent-marketing", part: 3, title: "An AI agent ran our marketing" },
  { key: "launch-week", part: 3, title: "Launch week, honestly (plan B)" },
  { key: "results", part: 3, title: "Two weeks in: honest numbers and the goal" },

  { key: "path", part: 0, title: "The whole path" },
  { key: "thanks", part: 0, title: "Questions" },
];
