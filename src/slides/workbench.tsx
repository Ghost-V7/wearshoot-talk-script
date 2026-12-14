import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleDot, FileCode2, Folder, Loader2, MousePointer2, RotateCw, Terminal, X } from "lucide-react";
import { SlideFrame } from "@/components/kit";
import { BrowserFrame } from "@/components/motion";
import { SHOTS } from "./media";

/** Ticks every 100 ms from 0 to `end`. Returns [tick, restart]. */
function useTicks(end: number): [number, () => void] {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (t >= end) return;
    const id = setTimeout(() => setT((x) => x + 1), 100);
    return () => clearTimeout(id);
  }, [t, end]);
  return [t, () => setT(0)];
}

function ReplayButton({ onClick, label = "Replay" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-[1.1rem] font-semibold text-ink hover:border-ink"
    >
      <RotateCw className="h-[1.1rem] w-[1.1rem]" /> {label}
    </button>
  );
}

const Logo = ({ src, className = "" }: { src: string; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/logos/${src}.png`} alt="" className={`rounded-[0.5rem] bg-white object-contain ${className}`} />
);

/* ------------------------------------------------------------------ */
/* Workbench: the tools we used, and the agent at work in the editor.  */
/* The task and commit are real: "feat(billing): monthly plans with      */
/* autopay (Razorpay Subscriptions)", Fri 4 Dec 2026, 5:33 pm.          */
/* The code lines are trimmed from wearshoot/src/lib/subscriptions.ts.   */
/* ------------------------------------------------------------------ */

const TOOLS: { logos: string[]; name: string; job: string; star?: boolean }[] = [
  { logos: ["claude"], name: "Claude", job: "Research, names, the plan. One long chat." },
  { logos: ["antigravity", "claude"], name: "Antigravity + Claude Code", job: "Our editor. The agent reads, writes and runs the code.", star: true },
  { logos: ["chrome"], name: "Claude in Chrome", job: "Uses the site like a customer, to test it." },
  { logos: ["bitbucket"], name: "Bitbucket", job: "Private home for the code. Every change saved." },
  { logos: ["docker", "nginx"], name: "VPS, Docker, Nginx Proxy Manager", job: "Runs the site, with HTTPS." },
  { logos: ["hostinger"], name: "Hostinger", job: "Domain, DNS and the business email." },
  { logos: ["razorpay", "gemini"], name: "Razorpay, Gemini, WhatsApp", job: "Services the agent connected for us." },
  { logos: ["google", "meta"], name: "Google Analytics, Meta Pixel", job: "Who visits, and which ads work." },
];

const FILES: { name: string; depth: number; dir?: boolean; key?: string }[] = [
  { name: "src", depth: 0, dir: true },
  { name: "app", depth: 1, dir: true },
  { name: "api/plan", depth: 2, dir: true },
  { name: "route.ts", depth: 3, key: "api" },
  { name: "app/buy", depth: 2, dir: true },
  { name: "BuyPhotos.tsx", depth: 3, key: "buy" },
  { name: "lib", depth: 1, dir: true },
  { name: "razorpay.ts", depth: 2, key: "rzp" },
  { name: "subscriptions.ts", depth: 2, key: "subs" },
  { name: "prisma", depth: 0, dir: true },
  { name: "schema.prisma", depth: 1, key: "schema" },
  { name: "scripts", depth: 0, dir: true },
  { name: "deploy.sh", depth: 1 },
];

const CODE = [
  "export async function startPlan(userId, planKey) {",
  "  const plan = startablePlans(settings).find(",
  "    (p) => p.key === planKey);",
  "  const planId = await razorpayPlanId(plan);",
  "  const sub = await rzp('/subscriptions', {",
  "    method: 'POST',",
  "    body: {",
  "      plan_id: planId,",
  "      total_count: TOTAL_COUNT,",
  "      customer_notify: 1,",
  "      notes: { userId, plan: plan.key },",
  "    },",
  "  });",
  "  await db.subscription.create({ data: { ... } });",
  "  return { subscriptionId: sub.id };",
  "}",
];

// Agent steps: [tick it appears, icon kind, text, file it touches]
const STEPS: { at: number; kind: "read" | "edit" | "run" | "done"; text: string; file?: string }[] = [
  { at: 12, kind: "read", text: "Read app/buy/BuyPhotos.tsx", file: "buy" },
  { at: 18, kind: "read", text: "Read lib/razorpay.ts", file: "rzp" },
  { at: 24, kind: "edit", text: "Write lib/subscriptions.ts  +228", file: "subs" },
  { at: 50, kind: "edit", text: "Edit prisma/schema.prisma  +29", file: "schema" },
  { at: 54, kind: "edit", text: "Edit api/plan/route.ts  +49", file: "api" },
  { at: 58, kind: "edit", text: "Edit app/buy/BuyPhotos.tsx  +162", file: "buy" },
  { at: 63, kind: "run", text: "npm run build  ✓ no errors" },
  { at: 70, kind: "done", text: "Committed: 13 files, +682 lines" },
];
const CODE_FROM = 25;
const CODE_PER_LINE = 1.4;
const WB_END = 80;

function StepIcon({ kind }: { kind: (typeof STEPS)[number]["kind"] }) {
  const cls = "h-[1rem] w-[1rem] shrink-0";
  if (kind === "read") return <FileCode2 className={`${cls} text-[#8ab4ff]`} />;
  if (kind === "edit") return <CircleDot className={`${cls} text-[#ffc53d]`} />;
  if (kind === "run") return <Terminal className={`${cls} text-[#c4a7ff]`} />;
  return <Check className={`${cls} text-[#3ddc97]`} strokeWidth={3} />;
}

export function Workbench() {
  const [t, replay] = useTicks(WB_END);
  const shown = STEPS.filter((s) => t >= s.at);
  const active = [...shown].reverse().find((s) => s.file)?.file;
  const codeLines = Math.max(0, Math.min(CODE.length, Math.floor((t - CODE_FROM) / CODE_PER_LINE)));

  return (
    <SlideFrame
      title="Our workbench"
      lead="Not one magic app. A few tools, each with one job. The agent does the typing. We give the orders and check the work."
      controls={<ReplayButton onClick={replay} />}
    >
      <div className="grid h-full grid-cols-[1fr_29rem] gap-8">
        {/* The editor: Antigravity with the Claude Code panel */}
        <div className="flex min-h-0 flex-col overflow-hidden rounded-md bg-[#1b1d23] text-[#d7dae0] shadow-[0_1.5rem_3rem_-1.8rem_rgba(10,12,20,0.6)]">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
            <span className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </span>
            <Logo src="antigravity" className="ml-2 h-[1.3rem] w-[1.3rem]" />
            <span className="text-[0.95rem] opacity-70">wearshoot, in Antigravity</span>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[10.5rem_1fr_19rem]">
            {/* Files */}
            <ul className="border-r border-white/10 py-3 font-mono text-[0.85rem]">
              {FILES.map((f) => (
                <li
                  key={f.name + f.depth}
                  className={`flex items-center gap-1.5 py-[0.2rem] pr-2 transition-colors ${f.key && f.key === active ? "bg-white/10 text-white" : "opacity-65"}`}
                  style={{ paddingLeft: `${0.7 + f.depth * 0.8}rem` }}
                >
                  {f.dir ? <Folder className="h-[0.85rem] w-[0.85rem] shrink-0 text-[#8ab4ff]" /> : <FileCode2 className="h-[0.85rem] w-[0.85rem] shrink-0 opacity-70" />}
                  <span className="truncate">{f.name}</span>
                </li>
              ))}
            </ul>
            {/* Code */}
            <div className="min-w-0 overflow-hidden px-4 py-3 font-mono text-[0.82rem] leading-[1.55]">
              <div className="mb-2 inline-block rounded-sm bg-white/8 px-2 py-0.5 text-[0.8rem] opacity-80">lib/subscriptions.ts</div>
              {CODE.map((line, i) => (
                <div key={i} className={`flex gap-3 whitespace-pre transition-opacity duration-300 ${i < codeLines ? "opacity-100" : "opacity-0"}`}>
                  <span className="w-[1.4rem] shrink-0 text-right opacity-35">{i + 1}</span>
                  <span className={i < codeLines ? "border-l-2 border-[#3ddc97]/70 pl-2" : "pl-2"}>{line}</span>
                </div>
              ))}
            </div>
            {/* Claude Code panel */}
            <div className="flex min-h-0 flex-col border-l border-white/10 bg-[#202329] p-3.5">
              <div className="flex items-center gap-2 text-[0.95rem] font-semibold">
                <Logo src="claude" className="h-[1.3rem] w-[1.3rem]" /> Claude Code
              </div>
              <AnimatePresence>
                {t >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 rounded-md bg-white/10 px-3 py-2.5 text-[0.95rem] leading-snug"
                  >
                    Add monthly plans with UPI Autopay, using Razorpay Subscriptions. Keep the one-time packs.
                  </motion.div>
                )}
              </AnimatePresence>
              <ul className="mt-3 flex flex-col gap-2">
                {shown.map((s) => (
                  <motion.li key={s.text} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-2 text-[0.88rem] leading-snug">
                    <span className="mt-[0.2rem]">
                      <StepIcon kind={s.kind} />
                    </span>
                    <span className={s.kind === "done" ? "font-semibold text-[#3ddc97]" : "font-mono opacity-85"}>{s.text}</span>
                  </motion.li>
                ))}
                {t >= 10 && t < STEPS[STEPS.length - 1].at && (
                  <li className="flex items-center gap-2 text-[0.88rem] opacity-60">
                    <Loader2 className="h-[1rem] w-[1rem] animate-spin" /> Working
                  </li>
                )}
              </ul>
              <AnimatePresence>
                {t >= 74 && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-auto text-[0.92rem] leading-snug opacity-85">
                    Done. Open the buy page and try a monthly plan before we deploy.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* The tools */}
        <ul className="flex min-h-0 flex-col justify-between">
          {TOOLS.map((x, i) => (
            <motion.li
              key={x.name}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.07 }}
              className={`flex items-center gap-3.5 rounded-md px-3.5 py-2 ${x.star ? "bg-surface shadow-[0_0_0_2px_var(--accent)]" : ""}`}
            >
              <span className="relative flex h-[2.5rem] w-[3.4rem] shrink-0 items-center">
                {x.logos.map((l, j) => (
                  <Logo key={l} src={l} className={`absolute h-[2.3rem] w-[2.3rem] p-[0.2rem] ring-1 ring-line ${j ? "left-[1.1rem] top-[0.2rem]" : "left-0"}`} />
                ))}
              </span>
              <span className="min-w-0">
                <span className="block text-[1.2rem] leading-tight font-bold text-ink">{x.name}</span>
                <span className="block text-[1rem] leading-snug text-muted">{x.job}</span>
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Test and debug: Claude in Chrome uses the site like a seller.         */
/* The checks come from the launch checklist (our launch checklist).       */
/* The bug is real: commit "Version replaced example photos in the reel  */
/* player, so a long proxy cache can't keep old photos", Mon 30 Nov.     */
/* ------------------------------------------------------------------ */

type View = { kind: "shot"; src: string; url: string; pos?: string } | { kind: "pair" } | { kind: "phone"; src: string; url: string };

const TESTS: { name: string; action: string; view: View; cursor: [number, number]; bug?: boolean }[] = [
  { name: "Sign up with Google", action: "clicking Try free", view: { kind: "shot", src: "/shots/home-full.jpg", url: "wearshoot.com" }, cursor: [86, 9] },
  { name: "Upload a phone photo, get model photos", action: "uploading a saree photo", view: { kind: "shot", src: "/shots/home-full.jpg", url: "wearshoot.com" }, cursor: [40, 46] },
  { name: "20 real products: colour, print and border match", action: "comparing the photos", view: { kind: "pair" }, cursor: [52, 50] },
  { name: "Monthly plan with UPI Autopay", action: "picking the Seller plan", view: { kind: "shot", src: "/shots/pricing.jpg", url: "wearshoot.com/pricing" }, cursor: [56, 72] },
  { name: "One real payment on Razorpay", action: "paying by UPI", view: { kind: "shot", src: "/shots/pricing.jpg", url: "wearshoot.com/pricing" }, cursor: [30, 72] },
  { name: "On a phone: new photos show up", action: "opening the site on a phone", view: { kind: "phone", src: "/shots/home-mobile.jpg", url: "wearshoot.com" }, cursor: [50, 52], bug: true },
  { name: "Free tools give the right answer", action: "typing a price into the calculator", view: { kind: "shot", src: "/shots/tool-meesho.jpg", url: "wearshoot.com/tools/meesho-profit-calculator" }, cursor: [30, 62] },
];

const PER_TEST = 14; // ticks for one normal test
const BUG_FAIL = 14; // fail shown
const BUG_FIX = 18; // Claude Code fixing
const BUG_DEPLOY = 10; // deploying
const BUG_RETEST = 10; // testing again

type Status = "wait" | "run" | "pass" | "fail" | "fixed";
type Phase = "test" | "fail" | "fix" | "deploy" | "retest" | "ready";

function timeline() {
  const starts: number[] = [];
  let at = 5;
  for (const x of TESTS) {
    starts.push(at);
    at += PER_TEST + (x.bug ? BUG_FAIL + BUG_FIX + BUG_DEPLOY + BUG_RETEST : 0);
  }
  return { starts, end: at + 4 };
}
const TL = timeline();

function state(t: number) {
  const statuses: Status[] = TESTS.map(() => "wait");
  let cur = -1;
  let phase: Phase = "test";
  TESTS.forEach((x, i) => {
    const s = TL.starts[i];
    if (t < s) return;
    cur = i;
    const d = t - s;
    if (!x.bug) {
      statuses[i] = d < PER_TEST - 3 ? "run" : "pass";
      phase = "test";
      return;
    }
    const f = PER_TEST;
    if (d < f - 3) [statuses[i], phase] = ["run", "test"];
    else if (d < f + BUG_FAIL) [statuses[i], phase] = ["fail", "fail"];
    else if (d < f + BUG_FAIL + BUG_FIX) [statuses[i], phase] = ["fail", "fix"];
    else if (d < f + BUG_FAIL + BUG_FIX + BUG_DEPLOY) [statuses[i], phase] = ["fail", "deploy"];
    else if (d < f + BUG_FAIL + BUG_FIX + BUG_DEPLOY + BUG_RETEST - 3) [statuses[i], phase] = ["run", "retest"];
    else [statuses[i], phase] = ["fixed", "test"];
  });
  if (t >= TL.end - 2) phase = "ready";
  return { statuses, cur, phase: phase as Phase };
}

const LOOP: { key: Phase[]; label: string }[] = [
  { key: ["test", "fail", "retest"], label: "Test in Chrome" },
  { key: ["fix"], label: "Fix in Claude Code" },
  { key: ["deploy"], label: "Deploy" },
];

function StatusIcon({ s }: { s: Status }) {
  const box = "flex h-[1.9rem] w-[1.9rem] shrink-0 items-center justify-center rounded-full";
  if (s === "run") return <span className={`${box} border-2 border-line`}><Loader2 className="h-[1.1rem] w-[1.1rem] animate-spin text-muted" /></span>;
  if (s === "pass" || s === "fixed") return <span className={`${box} bg-[#1fc47a] text-white`}><Check className="h-[1.1rem] w-[1.1rem]" strokeWidth={3} /></span>;
  if (s === "fail") return <span className={`${box} bg-[#e5484d] text-white`}><X className="h-[1.1rem] w-[1.1rem]" strokeWidth={3} /></span>;
  return <span className={`${box} border-2 border-line`} />;
}

function Screen({ view }: { view: View }) {
  if (view.kind === "pair") {
    const s = SHOTS[0];
    return (
      <div className="grid h-full grid-cols-2 gap-3 bg-[#101217] p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.input} alt="Seller's phone photo" className="h-full w-full rounded-sm object-cover" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.result} alt="WearShoot model photo" className="h-full w-full rounded-sm object-cover object-top" />
      </div>
    );
  }
  if (view.kind === "phone") {
    return (
      <div className="flex h-full justify-center bg-[#e4e6eb] py-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={view.src} alt="wearshoot.com on a phone" className="h-full w-[16rem] rounded-[1.2rem] border-[0.35rem] border-[#16181d] object-cover object-top" />
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={view.src} alt={view.url} className="h-full w-full object-cover object-top" />;
}

export function TestDebug() {
  const [t, replay] = useTicks(TL.end);
  const { statuses, cur, phase } = state(t);
  const test = TESTS[Math.max(0, cur)];
  const viewKey = test.view.kind === "pair" ? "pair" : test.view.src;
  const allDone = phase === "ready";

  const caption =
    phase === "fail"
      ? "Bug: the new example photos don't show. The old ones are stuck in a cache."
      : phase === "fix"
        ? "Claude Code: add a version to each photo link, so a cache can't serve old photos"
        : phase === "deploy"
          ? "Deploying with ./scripts/deploy.sh"
          : phase === "retest"
            ? "Claude in Chrome: testing again"
            : allDone
              ? "Every check passed"
              : `Claude in Chrome: ${test.action}`;

  return (
    <SlideFrame
      title="Test like a customer, then fix"
      lead="Before telling anyone, Claude in Chrome used the site the way a seller would. Every bug went back to Claude Code, then deploy, then test again."
      controls={<ReplayButton onClick={replay} label="Run the tests again" />}
    >
      <div className="grid h-full grid-cols-[1fr_31rem] gap-8">
        <div className="flex min-h-0 flex-col gap-3">
          <BrowserFrame url={test.view.kind === "pair" ? "wearshoot.com/app/studio" : test.view.url} className="min-h-0 flex-1">
            <AnimatePresence mode="wait">
              <motion.div key={viewKey} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="absolute inset-0">
                <Screen view={test.view} />
              </motion.div>
            </AnimatePresence>
            {/* Bug outline */}
            <AnimatePresence>
              {(phase === "fail" || phase === "fix" || phase === "deploy") && (
                <motion.div
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute top-[24%] left-1/2 h-[44%] w-[17rem] -translate-x-1/2 rounded-md border-[0.25rem] border-[#e5484d] bg-[#e5484d]/10"
                >
                  <span className="absolute -top-[1.2rem] left-1/2 -translate-x-1/2 rounded-full bg-[#e5484d] px-3 py-1 text-[0.9rem] font-bold whitespace-nowrap text-white">
                    Old photos
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
            {/* The agent's cursor */}
            {cur >= 0 && !allDone && (
              <motion.div
                className="pointer-events-none absolute z-10"
                animate={{ left: `${test.cursor[0]}%`, top: `${test.cursor[1]}%` }}
                transition={{ type: "spring", stiffness: 60, damping: 14 }}
                style={{ left: "50%", top: "50%" }}
              >
                <motion.span
                  key={`${cur}-${phase}`}
                  className="absolute -top-[1.2rem] -left-[1.2rem] h-[2.4rem] w-[2.4rem] rounded-full border-[0.2rem] border-[#7c5cff]"
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={{ scale: [0.2, 1.3], opacity: [0, 1, 0] }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                />
                <MousePointer2 className="h-[2rem] w-[2rem] fill-[#7c5cff] text-white drop-shadow-lg" />
              </motion.div>
            )}
          </BrowserFrame>
          <div
            className={`flex items-center gap-3 rounded-md px-5 py-3 text-[1.15rem] font-semibold transition-colors ${
              phase === "fail" ? "bg-[#e5484d] text-white" : allDone ? "bg-[#1fc47a] text-white" : "bg-ink text-paper"
            }`}
          >
            <Logo src={phase === "fix" ? "claude" : phase === "deploy" ? "bitbucket" : "chrome"} className="h-[1.6rem] w-[1.6rem] p-[0.1rem]" />
            <span className="min-w-0 truncate">{caption}</span>
          </div>
        </div>

        <div className="flex min-h-0 flex-col">
          <ul className="flex flex-col gap-1.5">
            {TESTS.map((x, i) => (
              <li key={x.name} className={`flex items-center gap-3 rounded-md px-3 py-2 transition-colors ${i === cur && !allDone ? "bg-surface" : ""}`}>
                <StatusIcon s={statuses[i]} />
                <span className={`text-[1.15rem] leading-snug ${statuses[i] === "wait" ? "text-muted" : "font-semibold text-ink"}`}>{x.name}</span>
                {statuses[i] === "fixed" && <span className="ml-auto shrink-0 rounded-full bg-[#1fc47a]/15 px-2.5 py-0.5 text-[0.9rem] font-bold text-[#0f7a4a]">Fixed</span>}
              </li>
            ))}
          </ul>
          <div className="flex flex-1 items-center justify-center">
            <AnimatePresence>
              {allDone && (
                <motion.div
                  initial={{ opacity: 0, scale: 1.6, rotate: -14 }}
                  animate={{ opacity: 1, scale: 1, rotate: -6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="rounded-md border-[0.35rem] border-[#1fc47a] px-7 py-3 text-[2.6rem] leading-none font-extrabold text-[#1fc47a]"
                >
                  Ready to launch
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div>
            <div className="mb-2 text-[1rem] font-semibold text-muted">The loop, until everything passes</div>
            <div className="flex items-center gap-2">
              {LOOP.map((s, i) => {
                const on = !allDone && s.key.includes(phase) && (phase !== "test" || cur >= 0);
                return (
                  <React.Fragment key={s.label}>
                    <span
                      className={`flex-1 rounded-full px-3 py-2 text-center text-[0.98rem] font-bold whitespace-nowrap transition-colors ${
                        on ? "bg-accent text-[var(--on-accent)]" : "bg-surface text-muted"
                      }`}
                    >
                      {s.label}
                    </span>
                    {i < LOOP.length - 1 && <span className="text-muted">→</span>}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
