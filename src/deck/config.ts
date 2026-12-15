// ✏️  Put your real names here. They appear on the cover, chapter slides and the presenter view.
export const SPEAKERS = {
  1: "Vivan",
  2: "Vikam",
  3: "Rahul",
} as const;

// The live site. The last slide turns it into a QR code.
export const LIVE_SITE_URL = "https://wearshoot.com";

// ✏️  Keep these TRUE on the day: check /admin before the talk. They show on slide 25.
// Paying customers from outside (not our own test payments).
export const PAYING_SUBSCRIBERS = 0; // 15 Dec 2026, /admin: the only paying account is our own test account.
// Sign-ups from outside (not our own account). 4 on 15 Dec 2026, from /admin: 5 sellers minus our own.
export const SIGNUPS = 4;

// The goal on slide 25. It is shown as a goal, never as a result.
export const GOAL = { paying: 20, signups: 20, by: "31 December" };

// The monthly plan price in rupees. Slide 25 shows what the goal would earn each month.
export const PLAN_PRICE = 499;

export type PartId = 0 | 1 | 2 | 3;

export const PARTS: Record<PartId, { name: string; long: string; speaker: string; color: string; deep: string }> = {
  0: { name: "Opening & finale", long: "All three", speaker: "All three", color: "var(--ink)", deep: "var(--ink)" },
  1: { name: "Research", long: "Research the market", speaker: SPEAKERS[1], color: "var(--p1)", deep: "var(--p1-deep)" },
  2: { name: "Build", long: "Plan and build", speaker: SPEAKERS[2], color: "var(--p2)", deep: "var(--p2-deep)" },
  3: { name: "Launch", long: "Launch and sell", speaker: SPEAKERS[3], color: "var(--p3)", deep: "var(--p3-deep)" },
};

// Target speaking time for each part, in minutes (used by the presenter timer).
export const PART_TARGET_MIN: Record<PartId, number> = { 0: 4, 1: 8.25, 2: 8.5, 3: 9.5 };
