import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Container,
  Database,
  DatabaseBackup,
  Download,
  Globe,
  Lock,
  Monitor,
  RefreshCw,
  Send,
  Upload,
  Calculator,
  ImageDown,
  Ruler,
} from "lucide-react";
import { GOAL, PAYING_SUBSCRIBERS, PLAN_PRICE, SIGNUPS } from "@/deck/config";
import { Panel, Points, Segmented, SlideFrame } from "@/components/kit";
import { Pipeline } from "@/components/motion";
import { Chapter, NextUp, Recap } from "./shared";

export function P3Chapter() {
  return <Chapter part={3} title="Launch" line="Built isn't launched. Now it has to be live, safe, found, and sold." />;
}

function RunButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} className="rounded-full bg-accent px-6 py-3 text-[1.15rem] font-semibold text-[var(--on-accent)]">
      {label}
    </button>
  );
}

function useAutoRun() {
  const [run, setRun] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setRun(1), 500);
    return () => clearTimeout(t);
  }, []);
  return [run, () => setRun((r) => r + 1)] as const;
}

const ic = "h-[2.2rem] w-[2.2rem]";

/* ------------------------------------------------------------------ */

const HOSTS = {
  github: {
    label: "GitHub",
    points: ["The biggest developer community", "Free private repos and GitHub Actions for automation", "Vercel and most tools connect in one click"],
  },
  bitbucket: {
    label: "Bitbucket",
    points: ["Free private repos for small teams", "Works well with Jira", "We use it because our other projects already live there"],
  },
};

export function Repo() {
  const [h, setH] = useState<"github" | "bitbucket">("bitbucket");
  return (
    <SlideFrame
      title="Put the code in a private repo"
      lead="Every version saved, off your laptop. The server pulls the code from here, so the repo is the source of truth."
      controls={
        <Segmented
          options={[
            { value: "github", label: "GitHub" },
            { value: "bitbucket", label: "Bitbucket" },
          ]}
          value={h}
          onChange={setH}
        />
      }
    >
      <div className="grid h-full grid-cols-[1fr_30rem] gap-10">
        <AnimatePresence mode="wait">
          <motion.div key={h} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} className="flex flex-col justify-center">
            <div className="type-chapter text-[7rem] text-ink">{HOSTS[h].label}</div>
            <div className="mt-6">
              <Points size="lg" items={HOSTS[h].points} />
            </div>
          </motion.div>
        </AnimatePresence>
        <Panel className="flex flex-col justify-center gap-4 self-center p-8">
          <div className="text-[1.2rem] font-semibold text-muted">Either way</div>
          <p className="text-[1.6rem] leading-snug font-semibold text-ink">Make it private. Check .gitignore lists .env before the first push.</p>
          <p className="text-[1.25rem] leading-snug text-muted">Both are fine. Pick the one your team already uses.</p>
        </Panel>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const DEPLOY = [
  { icon: <Upload className={ic} />, name: "Push", detail: "main goes to Bitbucket" },
  { icon: <Download className={ic} />, name: "Pull", detail: "the server fetches it" },
  { icon: <Container className={ic} />, name: "Build", detail: "a fresh Docker image" },
  { icon: <DatabaseBackup className={ic} />, name: "Back up", detail: "database saved first" },
  { icon: <Database className={ic} />, name: "Update DB", detail: "stops if a change is risky" },
  { icon: <RefreshCw className={ic} />, name: "Restart", detail: "then waits for the health check" },
];

export function Deploy() {
  const [run, again] = useAutoRun();
  return (
    <SlideFrame
      title="Deploy with one command"
      lead="The agent wrote this script. We type ./scripts/deploy.sh and it does all six steps."
      controls={<RunButton onClick={again} label="Deploy again" />}
    >
      <div className="flex h-full flex-col justify-around">
        <Pipeline steps={DEPLOY} run={run} stepMs={650} />
        <p className="mx-auto max-w-[60rem] text-center text-[1.5rem] leading-snug text-muted">
          If the database update looks like it could lose data, the script stops. The old version keeps running, and nobody sees a broken site.
        </p>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const ROUTE = [
  { icon: <Monitor className={ic} />, name: "Browser", detail: "wearshoot.com" },
  { icon: <Globe className={ic} />, name: "DNS", detail: "A record points to the server" },
  { icon: <Lock className={ic} />, name: "Proxy", detail: "Nginx adds HTTPS" },
  { icon: <Container className={ic} />, name: "App", detail: "the Docker container" },
  { icon: <Database className={ic} />, name: "Database", detail: "private network only" },
];

export function DomainConnect() {
  const [run, again] = useAutoRun();
  return (
    <SlideFrame
      title="Connect the domain to the server"
      lead="Point the name at the server, then let a proxy handle HTTPS and send traffic to the app."
      controls={<RunButton onClick={again} label="Send a visit" />}
    >
      <div className="flex h-full flex-col justify-around">
        <Pipeline steps={ROUTE} run={run} stepMs={650} />
        <div className="grid grid-cols-[1fr_1fr] gap-8">
          <Panel className="overflow-hidden">
            <div className="grid grid-cols-[6rem_6rem_1fr] gap-3 border-b border-line px-5 py-3 text-[1rem] font-semibold text-muted">
              <span>Type</span>
              <span>Name</span>
              <span>Points to</span>
            </div>
            {[
              ["A", "@", "your server's IP"],
              ["A", "www", "your server's IP"],
            ].map(([t, n, v]) => (
              <div key={n} className="grid grid-cols-[6rem_6rem_1fr] gap-3 px-5 py-3 font-mono text-[1.15rem] text-ink">
                <span className="font-bold">{t}</span>
                <span>{n}</span>
                <span>{v}</span>
              </div>
            ))}
          </Panel>
          <Points
            items={["Set the records at your registrar, like Hostinger", "Nginx Proxy Manager: a free Let's Encrypt certificate, Force SSL on", "Send www to the main name, so Google sees one site"]}
          />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const TESTS = [
  "20 real products, start to finish",
  "Failure rate on the admin page under 15%",
  "One real payment, and the receipt arrives",
  "Works on a cheap Android phone",
  "The password reset email lands in the inbox",
  "/api/health answers, with an uptime check on it",
  "Google shows the right name and icon",
];

export function TestIt() {
  const [done, setDone] = useState<boolean[]>(TESTS.map(() => false));
  const count = done.filter(Boolean).length;
  const C = 2 * Math.PI * 42;
  return (
    <SlideFrame title="Test like a customer before you announce" lead="Everything before this was tested against fakes. Now use real products, real money and a real phone.">
      <div className="grid h-full grid-cols-[1fr_20rem] items-center gap-12">
        <ul className="space-y-1">
          {TESTS.map((l, i) => (
            <li key={l}>
              <button
                type="button"
                onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
                className="flex w-full items-center gap-4 rounded-md px-3 py-2 text-left hover:bg-surface"
              >
                <span
                  className={`flex h-[2.3rem] w-[2.3rem] shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    done[i] ? "border-accent bg-accent text-[var(--on-accent)]" : "border-line"
                  }`}
                >
                  {done[i] && <Check className="h-[1.3rem] w-[1.3rem]" strokeWidth={3} />}
                </span>
                <span className={`text-[1.5rem] ${done[i] ? "text-muted line-through" : "text-ink"}`}>{l}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="relative mx-auto h-[19rem] w-[19rem]">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--line)" strokeWidth="8" />
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={C}
              animate={{ strokeDashoffset: C * (1 - count / TESTS.length) }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="type-chapter text-[5.5rem] text-ink tabular-nums">
              {count}/{TESTS.length}
            </span>
            <span className="text-[1.15rem] text-muted">{count === TESTS.length ? "Ready to announce" : "Click to tick"}</span>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const TOOLS = [
  { icon: <Calculator className="h-[2rem] w-[2rem]" />, name: "Meesho profit calculator" },
  { icon: <ImageDown className="h-[2rem] w-[2rem]" />, name: "Marketplace image resizer" },
  { icon: <Ruler className="h-[2rem] w-[2rem]" />, name: "Size chart maker" },
];

export function Seo() {
  return (
    <SlideFrame title="Get found on Google" lead="SEO is slow, so start on launch day. The basics take an hour with an agent.">
      <div className="grid h-full grid-cols-[1fr_1fr] gap-10">
        <div className="flex flex-col justify-center gap-6">
          <Points
            items={[
              "Sitemap and robots file, then submit the site in Search Console",
              "Every page gets its own title and description",
              "Structured data, so Google shows our name and logo",
              "A favicon in a size Google accepts",
            ]}
          />
          <p className="rounded-md bg-surface p-5 text-[1.2rem] leading-snug text-muted">
            True story: Google showed the default Next.js triangle as our icon for days. It saved the icon before ours went live. One fix, then wait.
          </p>
        </div>
        <div className="flex flex-col justify-center gap-4">
          <div className="text-[1.2rem] font-semibold text-muted">Free tools that bring sellers in from Google</div>
          {TOOLS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.12 }}
              className="flex items-center gap-5 rounded-md bg-accent px-6 py-5 text-[var(--on-accent)]"
            >
              {t.icon}
              <span className="text-[1.6rem] font-bold">{t.name}</span>
            </motion.div>
          ))}
          <p className="text-[1.15rem] leading-snug text-muted">The same trick our competitors use. Sellers search for these every day.</p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

export function Videos() {
  return (
    <SlideFrame
      title="Marketing videos, made with code"
      lead="Remotion turns React components into MP4 videos. The agent edits them like any other code, then renders every size."
    >
      <div className="grid h-full grid-cols-[19rem_1fr] gap-12">
        <video src="/video/reel.mp4" autoPlay muted loop playsInline className="h-full w-full rounded-md bg-[#101217] object-cover" />
        <div className="flex flex-col justify-center gap-7">
          <ul className="grid grid-cols-2 gap-4">
            {[
              ["Reels", "English and Hindi, 33 seconds"],
              ["Product wall", "all 14 real products, 19 seconds"],
              ["Website demo", "16:9 for calls and YouTube"],
              ["Sale video and posts", "Christmas offer, Stories, Instagram posts"],
            ].map(([h, b]) => (
              <li key={h} className="rounded-md border border-line bg-surface p-5">
                <div className="text-[1.5rem] font-bold text-ink">{h}</div>
                <div className="mt-1 text-[1.15rem] text-muted">{b}</div>
              </li>
            ))}
          </ul>
          <Points
            items={[
              "Real results only. No fake reviews or made-up numbers",
              "Offer changes? Edit one line, render again, and every video updates",
            ]}
          />
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const FUNNEL = ["Find sellers who fit", "Personal first message", "Free sample on their product", "They sign up", "They pay"];

export function Outreach() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= FUNNEL.length) return;
    const t = setTimeout(() => setN((x) => x + 1), n === 0 ? 500 : 550);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <SlideFrame
      title="Getting the first customers"
      lead="The agent does the digging and the drafting. A person sends, at a human pace."
      controls={<RunButton onClick={() => setN(0)} label="Replay" />}
    >
      <div className="grid h-full grid-cols-[1fr_30rem] gap-12">
        <div className="flex flex-col justify-center gap-3">
          {FUNNEL.map((f, i) => (
            <motion.div
              key={f}
              initial={false}
              animate={{ opacity: i < n ? 1 : 0.15, scaleX: i < n ? 1 : 0.9 }}
              className="mx-auto flex items-center justify-center rounded-md bg-accent py-4 text-[1.55rem] font-bold text-[var(--on-accent)]"
              style={{ width: `${100 - i * 12}%` }}
            >
              {f}
            </motion.div>
          ))}
        </div>
        <div className="flex flex-col justify-center gap-6">
          <Points
            items={[
              "The agent built a list of 50 active sellers who fit, with why each one",
              "The first line mentions their latest product. Never the same message twice",
              "Lead with a free sample, not a price list",
              "20 to 30 new messages a day. Instagram flags accounts that blast",
              "Track every message in a sheet",
            ]}
          />
          <p className="rounded-md bg-surface p-5 text-[1.2rem] leading-snug text-ink">
            <Send className="mr-2 inline h-[1.2rem] w-[1.2rem]" />
            Runs by itself: the WhatsApp bot answers day and night, and the opt-in email list syncs on its own.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

export function Results() {
  const bars = [
    { label: "Paying customers", now: PAYING_SUBSCRIBERS, goal: GOAL.paying, suffix: "" },
    { label: "Sign-ups", now: SIGNUPS, goal: GOAL.signups, suffix: "+" },
  ];
  return (
    <SlideFrame title="Two weeks in: the honest numbers" lead="Live, tested and taking payments. Nobody from outside has paid yet. So here is our goal, out loud.">
      <div className="grid h-full grid-cols-[1fr_1fr] gap-8">
        <div className="flex min-h-0 flex-col gap-4">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.2 }}
            className="flex items-end gap-5 rounded-md bg-surface p-7"
          >
            <span className="type-chapter text-[9rem] leading-[0.8] text-ink">{PAYING_SUBSCRIBERS}</span>
            <span className="pb-1">
              <span className="block text-[1.8rem] leading-tight font-bold text-ink">paying customers{PAYING_SUBSCRIBERS === 0 ? ", yet" : ""}</span>
              <span className="mt-1 block text-[1.15rem] text-muted">Payments work: we tested them with our own money.</span>
            </span>
          </motion.div>
          <div className="grid flex-1 grid-cols-2 gap-4">
            {[
              ["2 days", "to build it, with agents"],
              ["Mon 30 Nov", "live on wearshoot.com"],
              ["1 seller", "said yes to a free sample"],
              ["37 creators", "got a partner email"],
            ].map(([k, v], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex flex-col justify-end rounded-md border border-line p-5"
              >
                <span className="text-[1.9rem] leading-tight font-extrabold text-ink">{k}</span>
                <span className="text-[1.15rem] text-muted">{v}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex min-h-0 flex-col rounded-md bg-ink p-7 text-paper">
          <div className="flex items-baseline justify-between">
            <span className="text-[1.8rem] font-bold">Our goal</span>
            <span className="rounded-full bg-white/15 px-3.5 py-1 text-[1rem] font-bold">by {GOAL.by}</span>
          </div>
          <div className="mt-4 flex flex-col gap-4">
            {bars.map((b, i) => (
              <div key={b.label}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[1.35rem] font-semibold">{b.label}</span>
                  <span className="text-[1.35rem] tabular-nums">
                    <b className="text-[2.2rem]">{b.now}</b> <span className="opacity-60">of {b.goal}{b.suffix}</span>
                  </span>
                </div>
                <div className="mt-2 h-[1.2rem] overflow-hidden rounded-full bg-white/12">
                  <motion.div
                    className="h-full rounded-full bg-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(2, Math.min(100, (b.now / b.goal) * 100))}%` }}
                    transition={{ duration: 1.2, delay: 0.6 + i * 0.3, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
            className="mt-5 flex items-baseline justify-between gap-4 rounded-md bg-white/8 px-5 py-2.5"
          >
            <span className="text-[1.15rem] opacity-80">
              If we hit it: {GOAL.paying} sellers × ₹{PLAN_PRICE}
            </span>
            <span className="text-[2rem] font-extrabold tabular-nums whitespace-nowrap">
              ₹{(GOAL.paying * PLAN_PRICE).toLocaleString("en-IN")}
              <span className="text-[1.15rem] font-semibold opacity-70"> a month</span>
            </span>
          </motion.div>
          <ul className="mt-4 space-y-1 text-[1.15rem] leading-snug">
            <li>Free samples made from each seller's own product</li>
            <li>Partners who already have sellers watching them</li>
            <li>The agent's daily follow-ups, every morning at 10</li>
          </ul>
          <p className="mt-auto pt-4 text-[1.3rem] leading-snug font-bold text-accent">
            Building is the easy part now. Selling is the real work. Check on us on {GOAL.by}.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

export function P3Recap() {
  return (
    <Recap
      part={3}
      lines={[
        "Private repo, one-command deploy, a backup before every change.",
        "Domain, HTTPS, a real-world test, then SEO from day one.",
        "Videos from code, and personal messages for the first customers.",
      ]}
      handover={<NextUp part={0}>the whole path on one page.</NextUp>}
    />
  );
}

