import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GOAL, PARTS, SPEAKERS } from "@/deck/config";
import { Segmented } from "@/components/kit";
import { BeforeAfter } from "./media";

export function Cover() {
  return (
    <div className="grid h-full grid-cols-[1fr_27rem] items-center gap-[4rem] bg-paper px-[5rem] pt-[3.5rem] pb-[5rem]">
      <div>
        <h1 className="type-chapter text-[10rem] text-ink">
          Idea to
          <br />
          paying
          <br />
          customers
        </h1>
        <p className="mt-8 max-w-[44rem] text-[1.9rem] leading-snug text-ink">
          How we researched, built and launched WearShoot with AI agents. Live in two days. Now the hard part: the first paying customers.
        </p>
        <div className="mt-10 flex gap-8 text-[1.25rem] text-muted">
          {([1, 2, 3] as const).map((n) => (
            <span key={n} className="flex items-center gap-2.5">
              <span className="h-[0.9rem] w-[0.9rem] rounded-full" style={{ background: PARTS[n].color }} />
              {SPEAKERS[n]}
            </span>
          ))}
        </div>
      </div>
      <BeforeAfter className="aspect-[3/4] w-full" />
    </div>
  );
}

/* ------------------------------------------------------------------ */

const TIMELINE = [
  { when: "Sun 29 Nov, 5:50 pm", what: "First line of code" },
  { when: "Mon 30 Nov, night", what: "Live on wearshoot.com" },
  { when: "Fri 4 Dec", what: "Monthly plans with UPI autopay" },
  { when: "Now", what: `Finding our first ${GOAL.paying} customers` },
];

export function Story() {
  return (
    <div className="flex h-full flex-col">
      <h2 className="type-title max-w-[60rem] text-[4.2rem] text-ink">Two weeks ago this was an idea. Today it's live and ready to take money.</h2>
      <p className="mt-4 max-w-[52rem] text-[1.5rem] leading-snug text-muted">
        WearShoot turns one phone photo of a dress into model photos in about two minutes, for small clothing sellers.
      </p>
      <div className="relative mt-auto mb-6">
        <div className="absolute top-[1.6rem] right-[6%] left-[6%] h-[0.3rem] bg-line" />
        <motion.div
          className="absolute top-[1.6rem] left-[6%] h-[0.3rem] bg-ink"
          initial={{ width: 0 }}
          animate={{ width: "88%" }}
          transition={{ duration: 2.4, ease: "easeInOut", delay: 0.3 }}
        />
        <ol className="relative grid grid-cols-4">
          {TIMELINE.map((t, i) => (
            <motion.li
              key={t.what}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.7 }}
              className="flex flex-col items-center text-center"
            >
              <span className={`h-[3.5rem] w-[3.5rem] rounded-full border-[0.35rem] ${i === 3 ? "border-ink bg-p3" : "border-ink bg-paper"}`} />
              <span className="mt-4 text-[1.45rem] text-muted">{t.when}</span>
              <span className={`mt-1 max-w-[18rem] leading-tight font-bold text-ink ${i === 3 ? "text-[3rem]" : "text-[2.2rem]"}`}>{t.what}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const SPLIT = {
  agent: {
    label: "What AI did",
    items: ["Wrote the code", "Dug up the competitors and their prices", "Wrote the deploy scripts", "Made the promo videos", "Built the outreach lists"],
  },
  us: {
    label: "What we had to know",
    items: ["Which problem is worth solving", "Whether the research was true", "What to build first and what to skip", "What to charge", "How to reach the first customer"],
  },
};

export function BigIdea() {
  const [v, setV] = useState<"agent" | "us">("agent");
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-end justify-between gap-8">
        <h2 className="type-title max-w-[56rem] text-[4.2rem] text-ink">Writing code is the easy part now. Knowing the steps is the skill.</h2>
        <Segmented
          options={[
            { value: "agent", label: "What AI did" },
            { value: "us", label: "What we had to know" },
          ]}
          value={v}
          onChange={setV}
        />
      </div>
      <AnimatePresence mode="wait">
        <motion.ul
          key={v}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="mt-auto mb-4 grid grid-cols-5 gap-4"
        >
          {SPLIT[v].items.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 280, damping: 24 }}
              className={`flex h-[15rem] items-end rounded-md p-6 text-[1.6rem] leading-tight font-bold ${
                v === "agent" ? "bg-surface text-ink" : "bg-ink text-paper"
              }`}
            >
              {item}
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
      <p className="text-[1.4rem] text-muted">Today we teach the second list. That's the part no agent does for you.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const AGENDA = [
  { part: 1 as const, line: "Is there money here? Competitors, demand, gaps, and where customers will come from." },
  { part: 2 as const, line: "The PRD, the stack, the server, the domain, payments and security. Then the agent builds." },
  { part: 3 as const, line: "Deploy, connect the domain, test, get found on Google, make videos, find customers." },
];

export function Agenda() {
  return (
    <div className="flex h-full flex-col">
      <h2 className="type-title text-[3.4rem] text-ink">The whole path, in three parts</h2>
      <div className="mt-10 grid flex-1 grid-cols-3 gap-6">
        {AGENDA.map((a, i) => (
          <motion.div
            key={a.part}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.12, type: "spring", stiffness: 260, damping: 26 }}
            className="flex flex-col justify-between rounded-md p-8"
            style={{ background: PARTS[a.part].color, color: a.part === 2 ? "#fff" : "#16181d" }}
          >
            <div className="flex items-baseline justify-between text-[1.25rem] font-semibold">
              <span>{PARTS[a.part].speaker}</span>
              <span>about 11 min</span>
            </div>
            <div>
              <div className="type-chapter text-[7.5rem]">{PARTS[a.part].name}</div>
              <p className="mt-4 text-[1.4rem] leading-snug font-medium">{a.line}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
