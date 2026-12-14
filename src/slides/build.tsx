import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CreditCard, FileCheck2, MousePointerClick, ServerCog, ShieldCheck, Wallet } from "lucide-react";
import { Hint, Panel, Points, SlideFrame } from "@/components/kit";
import { Pipeline, Terminal, type TermLine } from "@/components/motion";
import { Chapter, NextUp, Recap } from "./shared";

export function P2Chapter() {
  return <Chapter part={2} title="Build" line="Research in hand. We write it down, choose the tools, and let the agent build." />;
}

/* ------------------------------------------------------------------ */

const PRD = [
  ["Problem", "Small sellers can't afford model shoots"],
  ["Who it's for", "Instagram, WhatsApp and Meesho clothing sellers"],
  ["Competitors and gaps", "From the teardown, with prices"],
  ["Must-have at launch", "Upload, model photos, download, pay"],
  ["Later", "Bulk, reels, model shop, WhatsApp bot"],
  ["Pricing", "Packs and monthly plans, in rupees"],
  ["Success looks like", "First paying sellers in week one"],
  ["Tech, hosting, risks", "Stack, server size, what could go wrong"],
];

export function Prd() {
  return (
    <SlideFrame
      title="Write the PRD, with the research inside"
      lead="A product requirements document is one file that says what we build, for whom and why. The agent drafts it from the research. We cut it down."
    >
      <div className="grid h-full grid-cols-[1fr_24rem] gap-10">
        <Panel className="overflow-hidden p-8">
          <div className="font-mono text-[1.05rem] text-muted">docs/PRD.md</div>
          <ul className="mt-4 space-y-3">
            {PRD.map(([h, b], i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.18 }}
                className="grid grid-cols-[18rem_1fr] items-baseline gap-4"
              >
                <span className="text-[1.55rem] font-bold text-ink">{h}</span>
                <span className="text-[1.3rem] text-muted">{b}</span>
              </motion.li>
            ))}
          </ul>
        </Panel>
        <div className="flex flex-col justify-center gap-6">
          <p className="rounded-md bg-[#101217] p-6 font-mono text-[1.15rem] leading-snug text-white">
            <span className="text-[#ffc53d]">› </span>
            Write docs/PRD.md from research.md. Launch has only must-haves. Everything else goes under Later.
          </p>
          <Points items={["The PRD is what the agent reads before every feature", "The Later list is how you launch in two days, not two months"]} />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const STACK = [
  { layer: "Website", pick: "Next.js 15, React 19, Tailwind 4", why: "Pages and server code in one project. Fast, and Google can read it." },
  { layer: "Data", pick: "PostgreSQL with Prisma", why: "A real database for sellers, balances and payments. Prisma keeps the code type-safe." },
  { layer: "Sign in", pick: "Google login and email", why: "One tap for most sellers. Email as the fallback." },
  { layer: "Payments", pick: "Razorpay", why: "UPI, cards and UPI Autopay for monthly plans. Built for India." },
  { layer: "AI", pick: "Our own image API, Gemini for text", why: "The photo engine runs on our own API. Gemini writes listing text." },
  { layer: "Messages", pick: "Email, WhatsApp Cloud API", why: "Receipts and password resets by email. A WhatsApp bot for sellers." },
  { layer: "Hosting", pick: "A VPS with Docker", why: "Video jobs, photo storage and the database on one server we control." },
];

export function Stack() {
  const [i, setI] = useState(0);
  return (
    <SlideFrame title="Choose the stack" lead="Boring, popular tools. The agent knows them well, and help is one search away.">
      <div className="grid h-full grid-cols-[1fr_28rem] gap-10">
        <div className="flex flex-col justify-center gap-1.5">
          {STACK.map((s, j) => (
            <button
              key={s.layer}
              type="button"
              onClick={() => setI(j)}
              className={`relative grid grid-cols-[10rem_1fr] items-baseline gap-4 rounded-md px-6 py-4 text-left transition-colors ${
                j === i ? "text-[var(--on-accent)]" : "hover:bg-surface"
              }`}
            >
              {j === i && <motion.span layoutId="layer" className="absolute inset-0 rounded-md bg-accent" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className={`relative text-[1.15rem] font-semibold ${j === i ? "" : "text-muted"}`}>{s.layer}</span>
              <span className={`relative text-[1.8rem] font-bold ${j === i ? "" : "text-ink"}`}>{s.pick}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-col justify-center gap-5">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <div className="text-[1.15rem] font-semibold text-muted">Why</div>
              <p className="mt-2 text-[2rem] leading-snug font-semibold text-ink">{STACK[i].why}</p>
            </motion.div>
          </AnimatePresence>
          <Hint>Click each layer</Hint>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const VISITS = ["100", "1,000", "10,000", "100,000"];

export function Server() {
  const [heavy, setHeavy] = useState(true);
  const [files, setFiles] = useState(true);
  const [apps, setApps] = useState(true);
  const [v, setV] = useState(1);
  const needsVps = heavy || files || apps;
  const big = v >= 3 || (needsVps && v >= 2);
  const rec = !needsVps
    ? { name: "Vercel or Netlify", note: v >= 3 ? "Paid plan at this traffic" : "Free to start. Zero server work." }
    : big
      ? { name: "A bigger VPS, plus a CDN", note: "4 to 8 GB of memory, files on a CDN, monitoring, maybe a separate database" }
      : { name: "One VPS with Docker", note: "2 to 4 GB of memory is plenty to start. From a few hundred rupees a month" };
  const Toggle = ({ on, set, label }: { on: boolean; set: (b: boolean) => void; label: string }) => (
    <button type="button" onClick={() => set(!on)} className="flex items-center gap-4 rounded-md px-3 py-2.5 text-left hover:bg-surface">
      <span className={`relative h-[2rem] w-[3.6rem] shrink-0 rounded-full transition-colors ${on ? "bg-accent" : "bg-line"}`}>
        <motion.span layout className={`absolute top-[0.25rem] h-[1.5rem] w-[1.5rem] rounded-full bg-white ${on ? "right-[0.25rem]" : "left-[0.25rem]"}`} />
      </span>
      <span className="text-[1.4rem] text-ink">{label}</span>
    </button>
  );
  return (
    <SlideFrame title="Size the server for your users" lead="Guess your traffic and your heavy work first. That decides where the site lives.">
      <div className="grid h-full grid-cols-[1fr_32rem] gap-12">
        <div className="flex flex-col justify-center gap-2">
          <Toggle on={heavy} set={setHeavy} label="Heavy background work (videos, image processing)" />
          <Toggle on={files} set={setFiles} label="Stores lots of files (every seller's photos)" />
          <Toggle on={apps} set={setApps} label="Several apps sharing one server" />
          <div className="mt-6 px-3">
            <div className="flex justify-between text-[1.3rem]">
              <span className="text-ink">Visits a day</span>
              <span className="font-bold text-ink tabular-nums">{VISITS[v]}</span>
            </div>
            <input type="range" min={0} max={3} value={v} onChange={(e) => setV(Number(e.target.value))} className="mt-3 w-full accent-[var(--accent)]" aria-label="Visits a day" />
          </div>
        </div>
        <div className="flex flex-col justify-center gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={rec.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="rounded-md bg-accent p-8 text-[var(--on-accent)]"
            >
              <ServerCog className="h-[2.6rem] w-[2.6rem]" />
              <div className="mt-4 text-[2.3rem] leading-tight font-bold">{rec.name}</div>
              <p className="mt-2 text-[1.3rem] leading-snug">{rec.note}</p>
            </motion.div>
          </AnimatePresence>
          <p className="text-[1.15rem] leading-snug text-muted">
            WearShoot: all three are yes, so it runs on one VPS in Docker, with Postgres and nightly backups. A rough guide, not a formula.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const NAME_RULES = [
  "Short, and easy to say on a phone call",
  "Says what it does: wear + shoot",
  "No hyphens, no odd spelling",
  "The .com is free",
  "The Instagram handle is free too",
];

export function Domain() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= NAME_RULES.length) return;
    const t = setTimeout(() => setN((x) => x + 1), n === 0 ? 900 : 650);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <SlideFrame
      title="Find a name and a domain"
      lead="Ask the agent for 30 names from the PRD. Check the best five. Buy it the same day, before someone else does."
    >
      <div className="grid h-full grid-cols-[1fr_1fr] items-center gap-12">
        <div className="flex flex-col items-start gap-6">
          <div className="flex items-center gap-3 rounded-full border-2 border-line bg-surface py-3 pr-3 pl-7">
            <span className="font-mono text-[2.4rem] font-bold text-ink">wearshoot.com</span>
            <AnimatePresence>
              {n >= NAME_RULES.length && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  className="rounded-full bg-accent px-5 py-2 text-[1.2rem] font-bold text-[var(--on-accent)]"
                >
                  Bought
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <p className="text-[1.25rem] leading-snug text-muted">Registrars: Hostinger, GoDaddy, Namecheap, Cloudflare. A .com is usually around ₹1,000 a year.</p>
        </div>
        <ul className="space-y-3">
          {NAME_RULES.map((r, i) => (
            <li key={r} className="flex items-center gap-4">
              <span
                className={`flex h-[2.4rem] w-[2.4rem] shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                  i < n ? "border-accent bg-accent text-[var(--on-accent)]" : "border-line"
                }`}
              >
                {i < n && <Check className="h-[1.4rem] w-[1.4rem]" strokeWidth={3} />}
              </span>
              <span className={`text-[1.55rem] transition-colors ${i < n ? "text-ink" : "text-muted"}`}>{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const DAY = [
  { t: "Sun 5:50 pm", what: "Empty Next.js project" },
  { t: "5:58 pm", what: "Landing page: before and after, how it works, pricing" },
  { t: "6:29 pm", what: "Seller accounts, photo balance, studio, Razorpay packs, policy pages" },
  { t: "7:17 pm", what: "Redesign: animated hero, results gallery, video" },
  { t: "7:47 pm", what: "Competitor teardown and launch checklist written to docs" },
  { t: "8:13 pm", what: "Try before sign-up, 50 products at once, Dockerfile" },
  { t: "11:25 pm", what: "Auto refunds for failed shoots, receipts, admin page, ads tracking" },
  { t: "Mon 8:32 pm", what: "One-command deploy script" },
  { t: "Mon 10:35 pm", what: "Google login. wearshoot.com is live" },
];

export function BuildDay() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= DAY.length) return;
    const t = setTimeout(() => setN((x) => x + 1), 650);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <SlideFrame
      title="Two days, straight from our Bitbucket"
      lead="Every line below is a real commit in our Bitbucket repo. The agent wrote the code. We decided the order, and checked every step."
      controls={
        <button type="button" onClick={() => setN(0)} className="rounded-full border-2 border-line bg-surface px-6 py-3 text-[1.15rem] font-semibold text-ink">
          Replay
        </button>
      }
    >
      <ol className="relative grid h-full grid-cols-[11rem_1fr] content-center gap-x-6 gap-y-3">
        {DAY.map((d, i) => (
          <React.Fragment key={d.t}>
            <motion.span
              animate={{ opacity: i < n ? 1 : 0.15 }}
              className={`text-right font-mono text-[1.35rem] leading-[2.4rem] ${i === DAY.length - 1 ? "font-bold text-accent-deep" : "text-muted"}`}
            >
              {d.t}
            </motion.span>
            <motion.span
              animate={{ opacity: i < n ? 1 : 0.15, x: i < n ? 0 : -10 }}
              className={`leading-[2.4rem] ${i === DAY.length - 1 ? "text-[2rem] font-bold text-ink" : "text-[1.65rem] text-ink"}`}
            >
              {d.what}
            </motion.span>
          </React.Fragment>
        ))}
      </ol>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const WORK_LINES: TermLine[] = [
  { kind: "you", text: "Read docs/PRD.md and docs/PRODUCT_IDEAS.md. Plan 'try before sign-up'. No code yet." },
  { kind: "tool", text: "Read docs/PRD.md, docs/PRODUCT_IDEAS.md, src/app/page.tsx" },
  { kind: "agent", text: "Plan: upload on the home page, start the photos, limit tries per hour, attach them to the account on sign-up." },
  { kind: "you", text: "Good. Build it. Then test it in the browser like a seller would." },
  { kind: "tool", text: "Write src/app/api/try/route.ts" },
  { kind: "tool", text: "Edit src/app/page.tsx, src/app/signup/page.tsx" },
  { kind: "tool", text: "Run npm run build" },
  { kind: "tool", text: "Browser: upload a saree photo, sign up, check the photos are there" },
  { kind: "ok", text: "Works. Updated docs/PRODUCT_IDEAS.md. Committed." },
];

export function AgentWork() {
  return (
    <SlideFrame title="How we work with the agent" lead="The same loop for every feature. The docs folder is its memory between sessions.">
      <div className="grid h-full grid-cols-[1fr_26rem] gap-10">
        <Terminal lines={WORK_LINES} title="~/wearshoot" className="h-full" />
        <div className="flex flex-col justify-center">
          <Points
            items={[
              "CLAUDE.md holds the rules. docs/ holds the plan and what's done",
              "Plan mode first, then build",
              "Skills give it ready know-how: design, testing, SEO",
              "A browser extension lets it click through the site like a user",
              "One feature, one commit, then update the docs",
            ]}
          />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const ic = "h-[2.2rem] w-[2.2rem]";
const PAY = [
  { icon: <MousePointerClick className={ic} />, name: "Buy", detail: "seller picks a plan" },
  { icon: <FileCheck2 className={ic} />, name: "Order", detail: "our server creates it with the price" },
  { icon: <Wallet className={ic} />, name: "Pay", detail: "UPI, card or Autopay on Razorpay" },
  { icon: <ShieldCheck className={ic} />, name: "Verify", detail: "webhook signature and Razorpay's API" },
  { icon: <CreditCard className={ic} />, name: "Credit", detail: "only now are photos added" },
];

export function Payments() {
  const [run, setRun] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setRun(1), 500);
    return () => clearTimeout(t);
  }, []);
  return (
    <SlideFrame
      title="Add a payment gateway"
      lead="The browser can lie. Money is only real when Razorpay tells our server directly, with a signature we check."
      controls={
        <button type="button" onClick={() => setRun((r) => r + 1)} className="rounded-full bg-accent px-6 py-3 text-[1.15rem] font-semibold text-[var(--on-accent)]">
          Play again
        </button>
      }
    >
      <div className="flex h-full flex-col justify-around">
        <Pipeline steps={PAY} run={run} stepMs={750} />
        <div className="grid grid-cols-[1fr_1fr] gap-8">
          <Panel className="p-6">
            <div className="text-[1.3rem] font-bold text-ink">Before Razorpay approves your site</div>
            <p className="mt-2 text-[1.15rem] leading-snug text-muted">
              They review it. Have these pages live first: terms, privacy, refund and cancellation, contact with an address, an about page, and clear prices.
            </p>
          </Panel>
          <Panel className="p-6">
            <div className="text-[1.3rem] font-bold text-ink">Monthly plans</div>
            <p className="mt-2 text-[1.15rem] leading-snug text-muted">
              Razorpay Subscriptions with UPI Autopay. Each renewal is credited only after the invoice is paid in full.
            </p>
          </Panel>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const THREATS = [
  { risk: "Someone finds our API keys", fix: "Keys live only in the server's .env, readable by the owner. Never in git." },
  { risk: "A fake 'payment done' message", fix: "Check the webhook signature, and ask Razorpay's API before adding anything." },
  { risk: "A stranger opens /admin", fix: "Admin works only for emails on an allow-list." },
  { risk: "Bots spam uploads", fix: "Rate limits on uploads, sign-ups and the API." },
  { risk: "A bad deploy deletes data", fix: "Database backup before every deploy, plus nightly backups kept for 14 days." },
  { risk: "The database is open to the internet", fix: "It sits on a private Docker network. Only the app can reach it." },
  { risk: "Someone reads traffic on public Wi-Fi", fix: "HTTPS everywhere, with a free Let's Encrypt certificate." },
];

export function Security() {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <SlideFrame
      title="Security is part of the build, not after it"
      lead="Ask the agent: how could someone break this, or steal from it? Then fix each answer."
      controls={
        <button
          type="button"
          onClick={() => setOpen((o) => (o.length === THREATS.length ? [] : THREATS.map((_, i) => i)))}
          className="rounded-full bg-accent px-6 py-3 text-[1.15rem] font-semibold text-[var(--on-accent)]"
        >
          {open.length === THREATS.length ? "Hide fixes" : "Show all fixes"}
        </button>
      }
    >
      <ul className="flex h-full flex-col justify-center gap-2">
        {THREATS.map((t, i) => {
          const on = open.includes(i);
          return (
            <li key={t.risk}>
              <button
                type="button"
                onClick={() => setOpen((o) => (on ? o.filter((x) => x !== i) : [...o, i]))}
                className="grid w-full grid-cols-[3rem_31rem_1fr] items-center gap-5 rounded-md px-4 py-2.5 text-left hover:bg-surface"
              >
                <span
                  className={`flex h-[2.4rem] w-[2.4rem] items-center justify-center rounded-full transition-colors ${
                    on ? "bg-accent text-[var(--on-accent)]" : "bg-[#e5484d] text-white"
                  }`}
                >
                  {on ? <ShieldCheck className="h-[1.3rem] w-[1.3rem]" /> : <span className="text-[1.3rem] font-bold">!</span>}
                </span>
                <span className="text-[1.45rem] font-bold text-ink">{t.risk}</span>
                <AnimatePresence mode="wait">
                  {on ? (
                    <motion.span key="f" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-[1.25rem] leading-snug text-ink">
                      {t.fix}
                    </motion.span>
                  ) : (
                    <motion.span key="q" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[1.15rem] text-muted">
                      Click for the fix
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </li>
          );
        })}
      </ul>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const EXTRAS = [
  { group: "Get found", items: ["Google Search Console", "Sitemap", "Structured data"] },
  { group: "Measure", items: ["Google Analytics", "Google Ads tag", "Meta Pixel"] },
  { group: "Sign in", items: ["Google login", "Password reset email"] },
  { group: "Talk", items: ["Email (SMTP)", "Opt-in marketing email", "WhatsApp bot"] },
  { group: "Get paid", items: ["Razorpay", "Receipts and GST invoices"] },
  { group: "Run it", items: ["Admin page", "Health check", "Nightly backups"] },
];

export function Integrations() {
  return (
    <SlideFrame title="The extras every real business needs" lead="None of these is the product, but without them you can't sell, measure or support it.">
      <div className="grid h-full grid-cols-3 grid-rows-2 gap-5">
        {EXTRAS.map((g, i) => (
          <motion.div
            key={g.group}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            className="flex flex-col rounded-md border border-line bg-surface p-6"
          >
            <div className="text-[2rem] font-bold text-ink">{g.group}</div>
            <div className="mt-auto flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span key={it} className="rounded-full bg-accent px-4 py-2 text-[1.3rem] font-semibold text-[var(--on-accent)]">
                  {it}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

export function P2Recap() {
  return (
    <Recap
      part={2}
      lines={[
        "Write a PRD from the research. Launch with must-haves only.",
        "Pick boring tools, and size the server for your real work.",
        "Payments verified on the server. Security planned from day one.",
      ]}
      handover={<NextUp part={3}>it's built. Now it goes live and finds customers.</NextUp>}
    />
  );
}

