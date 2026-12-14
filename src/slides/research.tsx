import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Check, Search, TrendingUp, Eye, MessageCircle, Megaphone, Globe2 } from "lucide-react";
import { Hint, Panel, Points, Segmented, SlideFrame, Verdict } from "@/components/kit";
import { Chapter, NextUp, Recap } from "./shared";
import { SHOTS } from "./media";

export function P1Chapter() {
  return <Chapter part={1} title="Research" line="Before one line of code: is there money here, and can we reach the customers?" />;
}

/* ------------------------------------------------------------------ */

export function Problem() {
  const [v, setV] = useState<"have" | "sells">("have");
  return (
    <SlideFrame
      title="It started with a problem we kept seeing"
      lead="Small clothing sellers on Instagram, WhatsApp and Meesho need photos on a model. A shoot means a model, a photographer, a studio and days of waiting."
      controls={
        <Segmented
          options={[
            { value: "have", label: "What sellers have" },
            { value: "sells", label: "What sells" },
          ]}
          value={v}
          onChange={setV}
        />
      }
    >
      <div className="grid h-full grid-cols-4 gap-5">
        {SHOTS.map((s, i) => (
          <div key={s.key} className="relative overflow-hidden rounded-md bg-[#101217]">
            <AnimatePresence initial={false}>
              <motion.img
                key={v}
                src={v === "have" ? s.input : s.result}
                alt={v === "have" ? `${s.label} ${s.on}` : `${s.label} on a model`}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`absolute inset-0 h-full w-full object-cover ${v === "sells" ? "object-top" : ""}`}
              />
            </AnimatePresence>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/65 px-3.5 py-1 text-[0.95rem] font-semibold text-white">
              {v === "have" ? s.on : s.label}
            </span>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const RIVALS = [
  {
    name: "Ayna",
    who: "Big brands, worldwide",
    price: "$14 to $255 a month, plus enterprise deals",
    proof: "3,000+ brands, with named logos",
    gap: "Too expensive for a small seller",
  },
  {
    name: "Drapify",
    who: "Indian sellers and D2C brands",
    price: "₹9 to ₹25 a photo, packs ₹199 to ₹2,499",
    proof: "133 free tools pulling Google traffic",
    gap: "No video, no listing text, no Hindi, no WhatsApp",
  },
  {
    name: "SareeViz",
    who: "Saree sellers in Surat",
    price: "₹9 to ₹22 a photo, video from ₹10 a second",
    proof: "Claims 3K sellers and 200K images",
    gap: "Credits expire in 90 days, no bulk",
  },
  {
    name: "Zuri",
    who: "Kurti sellers",
    price: "₹399 to ₹5,999 a month",
    proof: "None shown",
    gap: "Kurtis only, monthly plans only",
  },
  {
    name: "Koro",
    who: "Indian D2C brands",
    price: "From ₹999 a month",
    proof: "A blog only",
    gap: "Pricing is unclear",
  },
];

export function Competitors() {
  const [i, setI] = useState(1);
  const r = RIVALS[i];
  return (
    <SlideFrame
      title="Find everyone already doing it"
      lead="Search the problem in the customer's words, check the Meta Ad Library and app stores, then have the agent write a teardown of each one."
    >
      <div className="grid h-full grid-cols-[1fr_34rem] gap-10">
        <div className="flex flex-col gap-3">
          {RIVALS.map((x, j) => (
            <button
              key={x.name}
              type="button"
              onClick={() => setI(j)}
              className={`relative flex items-baseline justify-between rounded-md px-6 py-4 text-left transition-colors ${
                j === i ? "text-[var(--on-accent)]" : "text-ink hover:bg-surface"
              }`}
            >
              {j === i && <motion.span layoutId="rival" className="absolute inset-0 rounded-md bg-accent" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative text-[1.9rem] font-bold">{x.name}</span>
              <span className={`relative text-[1.2rem] ${j === i ? "" : "text-muted"}`}>{x.who}</span>
            </button>
          ))}
          <div className="mt-auto">
            <Hint>Click a competitor. This table took the agent minutes, not days.</Hint>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }}>
            <Panel className="flex h-full flex-col justify-center gap-7 p-9">
              {[
                ["Price", r.price],
                ["Proof they show", r.proof],
                ["Their gap", r.gap],
              ].map(([k, val]) => (
                <div key={k}>
                  <div className="text-[1.1rem] font-semibold text-muted">{k}</div>
                  <div className="mt-1 text-[1.75rem] leading-snug font-bold text-ink">{val}</div>
                </div>
              ))}
            </Panel>
          </motion.div>
        </AnimatePresence>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const SIGNALS = [
  { sign: "They charge real money", seen: "₹9 to ₹25 a photo, plans up to ₹5,999 a month" },
  { sign: "They show customers", seen: "Ayna: 3,000+ brands. SareeViz: 3K sellers, 200K images" },
  { sign: "They spend to get traffic", seen: "Drapify runs 133 free tools just to rank on Google" },
  { sign: "They fight each other", seen: "SareeViz and Drapify write comparison posts naming each other" },
];

export function Money() {
  const [n, setN] = useState(0);
  return (
    <SlideFrame
      title="Are they actually making money?"
      lead="You can't see their bank account, but you can see the signs. Competitors are good news: they prove people pay."
      controls={
        <button
          type="button"
          onClick={() => setN((x) => (x >= SIGNALS.length ? 0 : x + 1))}
          className="rounded-full bg-accent px-6 py-3 text-[1.15rem] font-semibold text-[var(--on-accent)]"
        >
          {n >= SIGNALS.length ? "Start over" : "Next sign"}
        </button>
      }
    >
      <div className="grid h-full grid-cols-[1fr_22rem] gap-10">
        <ul className="flex flex-col justify-center gap-4">
          {SIGNALS.map((s, i) => (
            <motion.li
              key={s.sign}
              animate={{ opacity: i < n ? 1 : 0.4 }}
              className="grid grid-cols-[3rem_20rem_1fr] items-center gap-5 rounded-md bg-surface px-6 py-5"
            >
              <span className={`flex h-[2.6rem] w-[2.6rem] items-center justify-center rounded-full ${i < n ? "bg-accent text-[var(--on-accent)]" : "border-2 border-line"}`}>
                {i < n && <Check className="h-[1.5rem] w-[1.5rem]" strokeWidth={3} />}
              </span>
              <span className="text-[1.5rem] font-bold text-ink">{s.sign}</span>
              <span className="text-[1.25rem] leading-snug text-muted">{s.seen}</span>
            </motion.li>
          ))}
        </ul>
        <div className="flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            {n >= SIGNALS.length ? (
              <motion.div key="yes" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}>
                <div className="type-chapter text-[8rem] text-accent-deep">Yes</div>
                <p className="text-[1.3rem] text-ink">This niche makes money.</p>
              </motion.div>
            ) : (
              <motion.div key="count" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="type-chapter text-[8rem] text-ink tabular-nums">{n}/4</div>
                <p className="text-[1.3rem] text-muted">signs found</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const DOTS = [
  { name: "Ayna", x: 86, y: 14 },
  { name: "Koro", x: 60, y: 42 },
  { name: "Zuri", x: 46, y: 36 },
  { name: "SareeViz", x: 28, y: 62 },
  { name: "Drapify", x: 20, y: 70 },
];

export function MarketMap() {
  const [us, setUs] = useState(false);
  return (
    <SlideFrame
      title="Does one company own the market?"
      lead="If one giant owns it, a new player struggles. Here, Ayna owns big brands. Small Indian sellers are split between small tools with clear gaps."
      controls={
        <button type="button" onClick={() => setUs((u) => !u)} className="rounded-full bg-accent px-6 py-3 text-[1.15rem] font-semibold text-[var(--on-accent)]">
          {us ? "Hide WearShoot" : "Place WearShoot"}
        </button>
      }
    >
      <div className="grid h-full grid-cols-[1fr_22rem] gap-10">
        <div className="relative rounded-md border border-line bg-surface">
          <div className="absolute top-1/2 right-6 left-6 h-px bg-line" />
          <div className="absolute top-6 bottom-6 left-1/2 w-px bg-line" />
          <span className="absolute bottom-2 left-6 text-[1rem] text-muted">Small sellers</span>
          <span className="absolute right-6 bottom-2 text-[1rem] text-muted">Big brands</span>
          <span className="absolute top-3 left-1/2 ml-3 text-[1rem] text-muted">Expensive, more features</span>
          <span className="absolute bottom-8 left-1/2 ml-3 text-[1rem] text-muted">Cheap, fewer features</span>
          {DOTS.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 300, damping: 18 }}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${d.x}%`, top: `${d.y}%` }}
            >
              <span className={`rounded-full bg-ink ${d.name === "Ayna" ? "h-[3.4rem] w-[3.4rem]" : "h-[1.6rem] w-[1.6rem]"}`} />
              <span className="mt-1 text-[1.15rem] font-semibold text-ink">{d.name}</span>
            </motion.div>
          ))}
          <AnimatePresence>
            {us && (
              <motion.div
                initial={{ left: "50%", top: "50%", opacity: 0, scale: 0.4 }}
                animate={{ left: "22%", top: "30%", opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ type: "spring", stiffness: 160, damping: 18 }}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              >
                <span className="h-[2.4rem] w-[2.4rem] rounded-full bg-accent ring-[0.5rem] ring-accent/30" />
                <span className="mt-1 text-[1.3rem] font-bold text-accent-deep">WearShoot</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="flex flex-col justify-center gap-5">
          <Points
            items={[
              "One big player, for a different customer",
              "Small sellers: no clear winner",
              "Our spot: small sellers, the lowest price per photo, and more features",
            ]}
          />
          <p className="text-[1rem] text-muted">Rough positions from our teardown, not exact data.</p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const DEMAND_TOOLS = [
  { icon: <TrendingUp className="h-[2rem] w-[2rem]" />, name: "Google Trends", tells: "Is interest growing or dying? Which states search most? Is it seasonal, like Diwali or wedding season?" },
  { icon: <Search className="h-[2rem] w-[2rem]" />, name: "Keyword Planner", tells: "How many people search the problem each month, and how much advertisers pay per click." },
  { icon: <BarChart3 className="h-[2rem] w-[2rem]" />, name: "Similarweb", tells: "Rough traffic for each competitor, and whether it comes from Google, ads or social." },
  { icon: <Eye className="h-[2rem] w-[2rem]" />, name: "Just search it", tells: "Who ranks for your words? Are there ads? Ads mean someone earns money from that search." },
];

export function Demand() {
  return (
    <SlideFrame title="Is anyone searching for it?" lead="Check demand with free tools before you build. Ask the agent to collect this into one page for you.">
      <div className="grid h-full grid-cols-[1fr_26rem] gap-10">
        <div className="grid grid-cols-2 gap-5">
          {DEMAND_TOOLS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="flex flex-col rounded-md border border-line bg-surface p-6"
            >
              <span className="flex h-[3.6rem] w-[3.6rem] items-center justify-center rounded-full bg-accent text-[var(--on-accent)]">{t.icon}</span>
              <div className="mt-4 text-[1.6rem] font-bold text-ink">{t.name}</div>
              <p className="mt-1 text-[1.2rem] leading-snug text-muted">{t.tells}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-md bg-ink p-8 text-paper">
          <div className="text-[1.2rem] font-semibold opacity-70">What we found</div>
          <p className="text-[1.6rem] leading-snug font-semibold">
            Rivals get Google traffic from free seller tools and "X alternative" pages. So Google works in this niche, but slowly.
          </p>
          <p className="text-[1.25rem] leading-snug opacity-80">That told us two things: build free tools for Google, and don't wait for Google for the first customers.</p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const CHANNELS = {
  seo: {
    icon: <Globe2 className="h-[2.6rem] w-[2.6rem]" />,
    label: "Google search",
    when: "People already search for the problem",
    good: "Free, and it keeps working for years",
    bad: "Takes weeks to months to start",
    us: "Free seller tools: a Meesho profit calculator, an image resizer, a size chart maker",
  },
  ads: {
    icon: <Megaphone className="h-[2.6rem] w-[2.6rem]" />,
    label: "Content and ads",
    when: "People don't search, but they scroll",
    good: "Fast reach, and you control who sees it",
    bad: "Ads cost money from day one",
    us: "Motion-graphic reels and posts, made with code. Ads tracking ready for later",
  },
  dm: {
    icon: <MessageCircle className="h-[2.6rem] w-[2.6rem]" />,
    label: "Direct messages",
    when: "Customers are easy to find and contact",
    good: "The fastest way to the first 10 customers",
    bad: "Doesn't scale by itself",
    us: "Sellers are on Instagram with public catalogues. We message them with a free sample",
  },
} as const;
type Ch = keyof typeof CHANNELS;

export function Channels() {
  const [c, setC] = useState<Ch>("dm");
  const ch = CHANNELS[c];
  return (
    <SlideFrame
      title="Where will the first customers come from?"
      lead="Decide this before you build. It changes what you build."
      controls={
        <Segmented options={(Object.keys(CHANNELS) as Ch[]).map((k) => ({ value: k, label: CHANNELS[k].label }))} value={c} onChange={setC} />
      }
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={c}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="grid h-full grid-cols-[1fr_30rem] gap-10"
        >
          <div className="flex flex-col justify-center gap-6">
            <span className="flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-full bg-accent text-[var(--on-accent)]">{ch.icon}</span>
            <div>
              <div className="text-[1.15rem] font-semibold text-muted">Use it when</div>
              <div className="text-[2.8rem] leading-tight font-bold text-ink">{ch.when}</div>
            </div>
            <div className="flex gap-4">
              <Verdict kind="good">{ch.good}</Verdict>
              <Verdict kind="bad">{ch.bad}</Verdict>
            </div>
          </div>
          <Panel className="flex flex-col justify-center gap-3 p-8">
            <div className="text-[1.15rem] font-semibold text-muted">What WearShoot does</div>
            <p className="text-[2rem] leading-snug font-semibold text-ink">{ch.us}</p>
          </Panel>
        </motion.div>
      </AnimatePresence>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const GAPS = [
  { them: "Credits expire in 90 days", us: "Photos never expire" },
  { them: "₹9 to ₹25 a photo", us: "₹6 to ₹8 a photo" },
  { them: "No video (Drapify)", us: "Photos, video and ready reels" },
  { them: "No listing text, English only", us: "Listing text, in Hindi too" },
  { them: "No WhatsApp (Drapify)", us: "WhatsApp bot: send a photo, get a sample" },
  { them: "One category only (Zuri)", us: "Sarees, kurtis, dresses, menswear" },
];

export function Gaps() {
  const [flipped, setFlipped] = useState(0);
  return (
    <SlideFrame
      title="Find the gap. Then fill it."
      lead="Same market, but a reason to choose us. Every gap in the teardown became a line on our home page."
      controls={
        <button
          type="button"
          onClick={() => setFlipped((f) => (f >= GAPS.length ? 0 : GAPS.length))}
          className="rounded-full bg-accent px-6 py-3 text-[1.15rem] font-semibold text-[var(--on-accent)]"
        >
          {flipped >= GAPS.length ? "Show their side" : "Show our answer"}
        </button>
      }
    >
      <div className="grid h-full grid-cols-3 grid-rows-2 gap-5">
        {GAPS.map((g, i) => {
          const on = i < flipped;
          return (
            <button
              key={g.them}
              type="button"
              onClick={() => setFlipped((f) => (i < f ? i : i + 1))}
              className="relative [perspective:80rem]"
            >
              <motion.div
                animate={{ rotateY: on ? 180 : 0 }}
                transition={{ duration: 0.6, delay: flipped === GAPS.length || flipped === 0 ? i * 0.08 : 0, ease: [0.65, 0, 0.35, 1] }}
                className="relative h-full w-full [transform-style:preserve-3d]"
              >
                <div className="absolute inset-0 flex flex-col justify-between rounded-md border border-line bg-surface p-6 text-left [backface-visibility:hidden]">
                  <span className="text-[1.05rem] font-semibold text-muted">Them</span>
                  <span className="text-[1.8rem] leading-tight font-bold text-muted">{g.them}</span>
                </div>
                <div className="absolute inset-0 flex flex-col justify-between rounded-md bg-accent p-6 text-left text-[var(--on-accent)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <span className="text-[1.05rem] font-semibold">WearShoot</span>
                  <span className="text-[1.8rem] leading-tight font-bold">{g.us}</span>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const GO = [
  "Is the pain real, and does it happen every week?",
  "Are people already paying to fix it?",
  "Is there room, with no single winner for our customer?",
  "Do we fill a clear gap?",
  "Can we reach customers cheaply?",
];

export function GoNoGo() {
  const [done, setDone] = useState<boolean[]>(GO.map(() => false));
  const all = done.every(Boolean);
  return (
    <SlideFrame title="Go or no-go" lead="Five yeses, or don't build it yet. Every no is cheaper to find out now than after launch.">
      <div className="grid h-full grid-cols-[1fr_26rem] items-center gap-12">
        <ul className="space-y-2">
          {GO.map((q, i) => (
            <li key={q}>
              <button
                type="button"
                onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
                className="flex w-full items-center gap-5 rounded-md px-4 py-3 text-left hover:bg-surface"
              >
                <span
                  className={`flex h-[2.8rem] w-[2.8rem] shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    done[i] ? "border-accent bg-accent text-[var(--on-accent)]" : "border-line"
                  }`}
                >
                  {done[i] && <Check className="h-[1.6rem] w-[1.6rem]" strokeWidth={3} />}
                </span>
                <span className="text-[1.65rem] leading-snug text-ink">{q}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex h-[20rem] items-center justify-center">
          <AnimatePresence mode="wait">
            {all ? (
              <motion.div
                key="go"
                initial={{ scale: 2.2, opacity: 0, rotate: -14 }}
                animate={{ scale: 1, opacity: 1, rotate: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                className="rounded-md border-[0.6rem] border-accent-deep px-10 py-4"
              >
                <span className="type-chapter text-[9rem] text-accent-deep">Go</span>
              </motion.div>
            ) : (
              <motion.p key="wait" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-[1.4rem] text-muted">
                Tick each one as we answer it for WearShoot
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

export function P1Recap() {
  return (
    <Recap
      part={1}
      lines={[
        "Competitors who charge are proof of money, not a reason to quit.",
        "Look for a market with no single winner, and a gap you can fill.",
        "Know where the first customers come from before you build.",
      ]}
      handover={<NextUp part={2}>it's a go. Now we write it down and build it.</NextUp>}
    />
  );
}
