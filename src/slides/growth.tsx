import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Check, Lock, Wrench } from "lucide-react";
import { Hint, Segmented, SlideFrame } from "@/components/kit";
import { BrowserFrame } from "@/components/motion";
import { AutoScroll } from "./extra";

// eslint-disable-next-line @next/next/no-img-element
const Logo = ({ src, className = "" }: { src: string; className?: string }) => <img src={`/logos/${src}.png`} alt="" className={`rounded-[0.45rem] bg-white object-contain ${className}`} />;

/* ------------------------------------------------------------------ */
/* Launch-ready checklist. Every item is real (commits and the launch  */
/* checklist in the WearShoot project). The WhatsApp button was  */
/* missed: it had no number until the marketing agent found it (5 Dec)  */
/* and it was set in Admin settings (7 Dec).                            */
/* ------------------------------------------------------------------ */

const READY: { group: string; items: { t: string; d: string; missed?: boolean }[] }[] = [
  {
    group: "Trust",
    items: [
      { t: "Privacy, terms, refund pages", d: "Razorpay checks these before it lets you take money" },
      { t: "Brand icon and share image", d: "How your link looks when someone shares it" },
      { t: "About and contact pages", d: "A real business behind the site" },
    ],
  },
  {
    group: "Money",
    items: [
      { t: "Live Razorpay keys and webhook", d: "Test keys swapped for live ones" },
      { t: "One real payment, one receipt", d: "Paid with our own money first" },
      { t: "Automatic refunds", d: "A failed shoot gives the photos back" },
    ],
  },
  {
    group: "Found",
    items: [
      { t: "Sitemap, titles, descriptions", d: "So Google can read every page" },
      { t: "Analytics and ad pixels", d: "Know who comes, before you pay for ads" },
      { t: "www goes to wearshoot.com", d: "One address, always HTTPS" },
    ],
  },
  {
    group: "Safe and reachable",
    items: [
      { t: "Nightly database backup", d: "Kept for 14 days" },
      { t: "Health check after each deploy", d: "Deploy fails loudly, not silently" },
      { t: "WhatsApp button works", d: "It opened WhatsApp with no number", missed: true },
    ],
  },
];
const FLAT = READY.flatMap((g) => g.items);
const TICK_MS = 260;

export function LaunchReady() {
  const [n, setN] = useState(0);
  const [fixed, setFixed] = useState(false);
  useEffect(() => {
    if (n >= FLAT.length) return;
    const id = setTimeout(() => setN((x) => x + 1), n === 0 ? 600 : TICK_MS);
    return () => clearTimeout(id);
  }, [n]);
  const ok = FLAT.slice(0, n).filter((x) => !x.missed || fixed).length;
  const done = n >= FLAT.length;

  return (
    <SlideFrame
      title="Ready to launch? Check twelve things"
      lead="Not features. The boring things that make strangers trust you, pay you, find you, and reach you."
      controls={
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className={`text-[2.4rem] leading-none font-extrabold tabular-nums ${ok === FLAT.length ? "text-[#1fc47a]" : "text-ink"}`}>
              {ok}/{FLAT.length}
            </div>
            <div className="text-[0.95rem] font-semibold text-muted">ready</div>
          </div>
          <button
            type="button"
            onClick={() => {
              setN(0);
              setFixed(false);
            }}
            className="rounded-full border border-line bg-surface px-5 py-2.5 text-[1.1rem] font-semibold text-ink hover:border-ink"
          >
            Check again
          </button>
        </div>
      }
    >
      <div className="grid h-full grid-cols-4 gap-5">
        {READY.map((g, gi) => (
          <div key={g.group} className="flex min-h-0 flex-col gap-3">
            <div className="text-[1.15rem] font-bold text-ink">{g.group}</div>
            {g.items.map((it, ii) => {
              const idx = gi * 3 + ii;
              const shown = idx < n;
              const bad = shown && it.missed && !fixed;
              const good = shown && !bad;
              return (
                <motion.div
                  key={it.t}
                  layout
                  className={`relative flex flex-1 flex-col rounded-md p-4 transition-colors duration-300 ${
                    bad ? "bg-[#e5484d] text-white" : good ? "bg-surface" : "border-2 border-dashed border-line"
                  }`}
                >
                  <span
                    className={`flex h-[2.2rem] w-[2.2rem] items-center justify-center rounded-full transition-colors ${
                      bad ? "bg-white/25" : good ? "bg-[#1fc47a] text-white" : "border-2 border-line"
                    }`}
                  >
                    {bad ? <AlertTriangle className="h-[1.2rem] w-[1.2rem]" /> : good ? <Check className="h-[1.2rem] w-[1.2rem]" strokeWidth={3} /> : null}
                  </span>
                  <span className={`mt-2.5 text-[1.25rem] leading-tight font-bold ${shown ? "" : "text-muted"}`}>{it.t}</span>
                  <span className={`mt-1 text-[1rem] leading-snug ${bad ? "text-white/90" : "text-muted"}`}>
                    {it.missed && fixed ? "Found by our marketing agent. Fixed in Admin settings, no deploy." : it.d}
                  </span>
                  {bad && done && (
                    <button
                      type="button"
                      onClick={() => setFixed(true)}
                      className="mt-auto flex items-center justify-center gap-2 self-start rounded-full bg-white px-4 py-1.5 text-[1rem] font-bold text-[#c62a2f]"
                    >
                      <Wrench className="h-[1rem] w-[1rem]" /> Fix it
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* The marketing agent. Facts come from the agent's own session reports, */
/* 5 to 10 Dec 2026 (opencode with the browse extension in our Chrome).  */
/* No seller names, handles, emails or phone numbers on the slide.       */
/* ------------------------------------------------------------------ */

type Channel = { key: string; logo: string; name: string; did: string; result: string; locked?: boolean; img?: string };
const CHANNELS: Channel[] = [
  {
    key: "ig",
    logo: "instagram",
    name: "Instagram",
    did: "Posted 6 reels and posts in English and Hindi, with the AI label on. Sent 20+ personal DMs, each offering a free sample made from the seller's own product.",
    result: "1 seller said yes. A new account's messages land in Requests, where sellers rarely look.",
  },
  {
    key: "yt",
    logo: "youtube",
    name: "YouTube Shorts",
    did: "Made a WearShoot channel and turned our reels into 6 Shorts.",
    result: "About 500 views in the first week. The best one has 298.",
    img: "/shots/yt-channel.jpg",
  },
  { key: "th", logo: "threads", name: "Threads", did: "Posts in English and Hindi, plus helpful replies on real sellers' threads, with a free-sample offer.", result: "Free, but slow. Almost no followers yet." },
  { key: "x", logo: "x", name: "X", did: "Before and after posts, and the partner programme with a link card.", result: "Very little reach from a brand-new account." },
  { key: "qa", logo: "quora", name: "Quora", did: "Wrote a real 6-step guide: how to photograph a saree or kurti for your shop, with one soft link.", result: "Good answers keep getting found on Google for months." },
  { key: "ph", logo: "producthunt", name: "Product Hunt", did: "Made a launch page.", result: "1 upvote. Our sellers aren't on Product Hunt." },
  { key: "gm", logo: "gmail", name: "Gmail", did: "Found the business emails of ecommerce YouTubers and wholesalers. Sent 37 personal partner emails, no mass mailing.", result: "Sent on Thursday. Replies usually take 1 to 3 days." },
  { key: "tg", logo: "telegram", name: "Telegram", did: "Searched for seller groups to join.", result: "Mostly spam groups, so it skipped them." },
  { key: "rd", logo: "reddit", name: "Reddit", did: "Checked Indian ecommerce communities.", result: "Service ads aren't allowed there, so it didn't post." },
  { key: "wa", logo: "whatsapp", name: "WhatsApp", did: "Our rule: don't post here.", result: "The agent only fixed the site's WhatsApp button.", locked: true },
  { key: "li", logo: "linkedin", name: "LinkedIn", did: "Our rule: don't post here.", result: "Off-limits, so it never opened it.", locked: true },
];

const DAILY = ["Read new replies", "Answer them", "6 follow-ups", "6 new leads", "Watch sign-ups", "Write the log"];

export function AgentMarketing() {
  const [sel, setSel] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setSel((s) => (s + 1) % CHANNELS.length), 2600);
    return () => clearTimeout(id);
  }, [sel, auto]);
  const c = CHANNELS[sel];

  // Ellipse positions in a 100 x 100 box.
  const pos = CHANNELS.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / CHANNELS.length;
    return [50 + 41 * Math.cos(a), 50 + 40 * Math.sin(a)];
  });

  return (
    <SlideFrame
      title="An AI agent ran our marketing"
      lead="We gave an agent our Chrome, our videos and one goal: find sellers. It posted, messaged and emailed on every channel, and we set the rules."
    >
      <div className="grid h-full grid-cols-[minmax(0,1fr)_28rem] gap-8">
        <div className="flex min-h-0 min-w-0 flex-col gap-4">
          <div className="relative min-h-0 flex-1">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              {pos.map(([x, y], i) => (
                <line
                  key={i}
                  x1={50}
                  y1={50}
                  x2={x}
                  y2={y}
                  stroke={i === sel ? "var(--accent)" : "currentColor"}
                  strokeOpacity={i === sel ? 1 : 0.15}
                  strokeWidth={i === sel ? 3 : 1.5}
                  strokeDasharray={CHANNELS[i].locked ? "4 5" : undefined}
                  vectorEffect="non-scaling-stroke"
                  className="text-ink transition-all duration-300"
                />
              ))}
            </svg>
            {/* The agent */}
            <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-md bg-ink px-5 py-3.5 text-paper shadow-xl">
              <span className="relative flex">
                <Logo src="opencode" className="h-[2.6rem] w-[2.6rem] p-[0.15rem]" />
                <span className="absolute -top-1 -right-1 h-3 w-3 animate-ping rounded-full bg-[#1fc47a]" />
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#1fc47a]" />
              </span>
              <span className="text-[1.1rem] leading-tight font-bold">AI agent</span>
              <span className="text-[0.85rem] opacity-70">in our Chrome</span>
            </div>
            {CHANNELS.map((ch, i) => (
              <button
                key={ch.key}
                type="button"
                onClick={() => {
                  setAuto(false);
                  setSel(i);
                }}
                aria-label={ch.name}
                style={{ left: `${pos[i][0]}%`, top: `${pos[i][1]}%` }}
                className={`absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-md px-2 py-1.5 transition-all duration-300 ${
                  i === sel ? "scale-110 bg-surface shadow-[0_0_0_2px_var(--accent)]" : "hover:bg-surface/70"
                } ${ch.locked ? "opacity-60" : ""}`}
              >
                <span className="relative">
                  <Logo src={ch.logo} className="h-[2.5rem] w-[2.5rem] p-[0.15rem] ring-1 ring-line" />
                  {ch.locked && (
                    <span className="absolute -right-1.5 -bottom-1.5 flex h-[1.3rem] w-[1.3rem] items-center justify-center rounded-full bg-ink text-paper">
                      <Lock className="h-[0.75rem] w-[0.75rem]" />
                    </span>
                  )}
                </span>
                <span className="text-[0.88rem] font-semibold whitespace-nowrap text-ink">{ch.name}</span>
              </button>
            ))}
          </div>
          <div className="rounded-md bg-surface px-5 py-3.5">
            <div className="text-[1rem] font-semibold text-muted">And every day at 10:00, by itself</div>
            <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-2">
              {DAILY.map((d, i) => (
                <React.Fragment key={d}>
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.12 }}
                    className="rounded-full bg-paper px-3 py-1.5 text-[0.92rem] font-bold whitespace-nowrap text-ink"
                  >
                    {d}
                  </motion.span>
                  {i < DAILY.length - 1 && <span className="text-muted">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-col rounded-md bg-ink p-6 text-paper">
          <AnimatePresence mode="wait">
            <motion.div key={c.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }} className="flex min-h-0 flex-1 flex-col">
              <div className="flex items-center gap-3">
                <Logo src={c.logo} className="h-[2.4rem] w-[2.4rem] p-[0.15rem]" />
                <span className="text-[1.7rem] font-bold">{c.name}</span>
                {c.locked && <span className="ml-auto rounded-full bg-white/15 px-3 py-1 text-[0.9rem] font-bold">Off-limits</span>}
              </div>
              <div className="mt-4 text-[0.95rem] font-semibold opacity-60">What the agent did</div>
              <p className="mt-1 text-[1.25rem] leading-snug">{c.did}</p>
              <div className="mt-4 text-[0.95rem] font-semibold opacity-60">What happened</div>
              <p className="mt-1 text-[1.25rem] leading-snug font-semibold text-accent">{c.result}</p>
              {c.img && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.img} alt="The WearShoot YouTube channel" className="mt-4 min-h-0 w-full flex-1 rounded-sm object-cover object-top" />
              )}
            </motion.div>
          </AnimatePresence>
          {auto ? (
            <div className="mt-3 text-paper/80">
              <Hint>Click any channel</Hint>
            </div>
          ) : null}
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Launch week, honestly, and plan B: partners.                          */
/* Numbers from the agent's reports (to 10 Dec 2026) and YouTube.        */
/* Partner maths from wearshoot.com/partners: 30% of ₹999 = ₹300/month.  */
/* The partner programme was built and deployed by the agent on 10 Dec   */
/* (page, ?ref= links, tracking in Admin).                               */
/* ------------------------------------------------------------------ */

const WEEK: { n: string; l: string }[] = [
  { n: "37", l: "personal emails to creators and wholesalers" },
  { n: "20+", l: "personal DMs, each with a free sample offer" },
  { n: "6", l: "YouTube Shorts, about 500 views" },
  { n: "6", l: "Instagram reels and posts, English and Hindi" },
  { n: "1", l: "seller said yes to a free sample" },
  { n: "1", l: "partner programme, built in an evening" },
];

export function LaunchWeek() {
  const [view, setView] = useState<"week" | "plan">("week");
  const [sellers, setSellers] = useState(10);
  const earn = sellers * 300;

  return (
    <SlideFrame
      title="Launch week, honestly"
      lead="Building took two days. Getting heard is the hard part. A new account with 30 followers reaches almost nobody, however good the offer."
      controls={
        <Segmented
          options={[
            { value: "week", label: "What happened" },
            { value: "plan", label: "Plan B: partners" },
          ]}
          value={view}
          onChange={setView}
        />
      }
    >
      <AnimatePresence mode="wait">
        {view === "week" ? (
          <motion.div key="week" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid h-full grid-cols-[1fr_27rem] gap-8">
            <div className="grid grid-cols-3 grid-rows-2 gap-4">
              {WEEK.map((w, i) => (
                <motion.div
                  key={w.l}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.09 }}
                  className="flex flex-col justify-end rounded-md bg-surface p-6"
                >
                  <span className="type-chapter text-[5rem] leading-none text-accent-deep">{w.n}</span>
                  <span className="mt-2 text-[1.2rem] leading-snug font-semibold text-ink">{w.l}</span>
                </motion.div>
              ))}
            </div>
            <div className="flex flex-col justify-center gap-5 rounded-md bg-ink p-7 text-paper">
              <div className="text-[1.05rem] font-semibold opacity-60">What we learned</div>
              <p className="text-[1.5rem] leading-snug font-bold">The offer wasn't the problem. Reach was.</p>
              <p className="text-[1.2rem] leading-snug opacity-85">
                Cold messages from a new account mostly go unseen. A free sample made from the seller's own product is what gets a yes.
              </p>
              <p className="text-[1.2rem] leading-snug opacity-85">So: borrow an audience. People sellers already follow can send them to us, and get paid for it.</p>
            </div>
          </motion.div>
        ) : (
          <motion.div key="plan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid h-full grid-cols-[1fr_30rem] gap-8">
            <BrowserFrame url="wearshoot.com/partners" className="h-full">
              <div className="absolute inset-0">
                <AutoScroll src="/shots/partners.jpg" alt="The WearShoot partner programme page" />
              </div>
            </BrowserFrame>
            <div className="flex flex-col justify-center gap-6">
              <p className="text-[1.3rem] leading-snug text-ink">
                Creators and wholesalers get <b>30% of what their sellers pay, every month</b>. The agent built this page, the referral links and the tracking in one evening.
              </p>
              <div className="rounded-md bg-surface p-6">
                <label htmlFor="sellers" className="text-[1.05rem] font-semibold text-muted">
                  Sellers one partner sends us
                </label>
                <div className="mt-1 text-[2.6rem] leading-none font-extrabold text-ink tabular-nums">{sellers}</div>
                <input
                  id="sellers"
                  type="range"
                  min={1}
                  max={30}
                  value={sellers}
                  onChange={(e) => setSellers(Number(e.target.value))}
                  className="mt-4 w-full accent-[var(--accent)]"
                />
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-[0.95rem] font-semibold text-muted">The partner earns</div>
                    <div className="text-[1.7rem] font-extrabold text-ink tabular-nums">₹{earn.toLocaleString("en-IN")}/mo</div>
                  </div>
                  <div>
                    <div className="text-[0.95rem] font-semibold text-muted">We get</div>
                    <div className="text-[1.7rem] font-extrabold text-ink tabular-nums">{sellers} sellers</div>
                  </div>
                </div>
                <div className="mt-3 text-[0.95rem] text-muted">On the ₹999 Seller plan. 30% is ₹300 a month per seller.</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideFrame>
  );
}
