import React from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { LIVE_SITE_URL, PARTS, SPEAKERS, type PartId } from "@/deck/config";

const PATH: { part: PartId; step: string }[] = [
  { part: 1, step: "Spot a problem" },
  { part: 1, step: "Find competitors" },
  { part: 1, step: "Check they make money" },
  { part: 1, step: "Check search demand" },
  { part: 1, step: "Pick the first channel" },
  { part: 1, step: "Find the gap. Go or no-go" },
  { part: 2, step: "Write the PRD" },
  { part: 2, step: "Choose the stack" },
  { part: 2, step: "Size the server" },
  { part: 2, step: "Buy the domain" },
  { part: 2, step: "Build with the agent" },
  { part: 2, step: "Payments and security" },
  { part: 3, step: "Repo and deploy" },
  { part: 3, step: "Domain and HTTPS" },
  { part: 3, step: "Test with real money" },
  { part: 3, step: "SEO and free tools" },
  { part: 3, step: "Videos from code" },
  { part: 3, step: "First customers" },
];

export function PathMap() {
  return (
    <div className="flex h-full flex-col">
      <h2 className="type-title text-[3.4rem] text-ink">The whole path on one page</h2>
      <p className="mt-3 text-[1.45rem] text-muted">Take a photo of this slide. It's the checklist we follow for every new product.</p>
      <ol className="mt-8 grid flex-1 grid-cols-6 grid-rows-3 gap-3">
        {PATH.map((p, i) => (
          <motion.li
            key={p.step}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.07, type: "spring", stiffness: 320, damping: 24 }}
            className="flex flex-col justify-between rounded-md p-4"
            style={{ background: PARTS[p.part].color, color: p.part === 2 ? "#fff" : "#16181d" }}
          >
            <span className="type-chapter text-[2.8rem]">{i + 1}</span>
            <span className="text-[1.3rem] leading-tight font-bold">{p.step}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const DAYS = [
  {
    day: "Day 1",
    blocks: [
      ["Morning", "Research with the agent: competitors, prices, demand, gaps. Decide go or no-go"],
      ["Afternoon", "PRD, stack, server size. Buy the domain"],
      ["Evening", "Build the core: landing page, sign-in, the main feature"],
    ],
  },
  {
    day: "Day 2",
    blocks: [
      ["Morning", "Payments, policy pages, the security list"],
      ["Afternoon", "Repo, deploy script, domain, HTTPS. Test with real money"],
      ["Evening", "SEO basics, one launch video, first 20 messages"],
    ],
  },
];

export function TwoDays() {
  return (
    <div className="flex h-full flex-col">
      <h2 className="type-title text-[3.4rem] text-ink">Your turn: two days, zero to live</h2>
      <p className="mt-3 text-[1.45rem] text-muted">A simple site can go live in under 12 hours. A real business with payments takes about two days.</p>
      <div className="mt-8 grid flex-1 grid-cols-2 gap-6">
        {DAYS.map((d, i) => (
          <motion.div
            key={d.day}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.15 }}
            className="flex flex-col rounded-md border border-line bg-surface p-7"
          >
            <div className="type-chapter text-[6rem] text-ink">{d.day}</div>
            <ul className="mt-auto space-y-6">
              {d.blocks.map(([when, what]) => (
                <li key={when} className="grid grid-cols-[10rem_1fr] items-baseline gap-4">
                  <span className="text-[1.35rem] font-semibold text-muted">{when}</span>
                  <span className="text-[1.7rem] leading-snug text-ink">{what}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function Thanks() {
  const url = LIVE_SITE_URL.trim();
  return (
    <div className="grid h-full grid-cols-[minmax(0,1fr)_24rem] gap-[4rem]">
      <div className="flex min-w-0 flex-col justify-between">
        <div>
          <h2 className="type-chapter text-[11rem] text-ink">Questions?</h2>
          <p className="mt-6 max-w-[44rem] text-[1.6rem] leading-snug text-muted">
            Coding can be automated now. Knowing what to build, and how to get it to customers, is still on us.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-[1.45rem] text-ink">
          {([1, 2, 3] as const).map((n) => (
            <span key={n} className="flex items-center gap-2.5">
              <span className="h-[1rem] w-[1rem] rounded-full" style={{ background: PARTS[n].color }} />
              <span className="font-semibold">{SPEAKERS[n]}</span>
              <span className="text-muted">{PARTS[n].name}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-4">
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -6 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.2 }}
          className="aspect-square w-full rounded-md bg-white p-6 shadow-[0_2rem_4rem_-2rem_rgba(10,12,20,0.5)]"
        >
          {url && <QRCodeSVG value={url} size={512} level="M" className="h-full w-full" fgColor="#16181d" bgColor="#ffffff" />}
        </motion.div>
        <div className="font-mono text-[1.8rem] font-bold text-ink">{url.replace(/^https?:\/\//, "")}</div>
        <div className="text-[1.2rem] text-muted">First 4 photos free, no card needed.</div>
      </div>
    </div>
  );
}
