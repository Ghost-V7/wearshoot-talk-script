import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MousePointerClick, Search, Sparkles, X } from "lucide-react";
import { Segmented, SlideFrame } from "@/components/kit";

/* ------------------------------------------------------------------ */
/* Search demand: keyword volumes, competition and 12-month trends.     */
/* The numbers are EXAMPLES to show the method, and the slide says so.   */
/* Replace them with your own Keyword Planner / Google Trends results.   */
/* ------------------------------------------------------------------ */

type Comp = "High" | "Medium" | "Low";
const KEYWORDS: { k: string; vol: number; comp: Comp; trend: number[]; sweet?: boolean }[] = [
  { k: "ai photoshoot", vol: 49500, comp: "High", trend: [22, 25, 28, 30, 35, 40, 46, 52, 60, 68, 82, 100] },
  { k: "product photoshoot", vol: 40500, comp: "High", trend: [70, 72, 68, 74, 71, 73, 76, 72, 75, 78, 80, 82] },
  { k: "saree photoshoot", vol: 33100, comp: "Medium", trend: [60, 55, 45, 40, 48, 58, 52, 50, 62, 78, 95, 100] },
  { k: "virtual try on", vol: 14800, comp: "Medium", trend: [40, 42, 45, 44, 50, 55, 53, 60, 62, 65, 70, 74] },
  { k: "model photoshoot for clothes", vol: 6600, comp: "Low", trend: [30, 32, 35, 38, 42, 47, 50, 58, 63, 72, 85, 100], sweet: true },
  { k: "ai model for clothes", vol: 5400, comp: "Low", trend: [8, 10, 12, 15, 20, 26, 34, 42, 55, 68, 84, 100], sweet: true },
  { k: "meesho product photoshoot", vol: 2400, comp: "Low", trend: [20, 25, 30, 28, 35, 40, 45, 52, 58, 66, 80, 100], sweet: true },
];
const MAX_VOL = Math.max(...KEYWORDS.map((x) => x.vol));
const COMP_STYLE: Record<Comp, string> = {
  High: "bg-[#e5484d]/12 text-[#c62a2f]",
  Medium: "bg-[#f5a524]/18 text-[#a15c00]",
  Low: "bg-[#1fc47a]/15 text-[#0f7a4a]",
};

function growth(t: number[]) {
  const x = t[t.length - 1] / t[0];
  return x < 1.3 ? "Flat all year" : `${x >= 10 ? Math.round(x) : x.toFixed(1)}× in a year`;
}

function TrendChart({ trend }: { trend: number[] }) {
  const W = 560, H = 230, P = 8;
  const pts = trend.map((v, i) => [P + (i * (W - 2 * P)) / (trend.length - 1), H - P - (v / 100) * (H - 2 * P)]);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${W - P},${H} L${P},${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full overflow-visible" preserveAspectRatio="none">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={0} x2={W} y1={H * f} y2={H * f} stroke="currentColor" strokeOpacity={0.12} strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
      ))}
      <motion.path key={`a-${line}`} d={area} fill="var(--accent)" initial={{ opacity: 0 }} animate={{ opacity: 0.18 }} transition={{ duration: 0.8, delay: 0.3 }} />
      <motion.path
        key={`l-${line}`}
        d={line}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
    </svg>
  );
}

export function SearchDemand() {
  const [mode, setMode] = useState<"all" | "sweet">("all");
  const [sel, setSel] = useState(0);
  const cur = KEYWORDS[sel];

  return (
    <SlideFrame
      title="What do people type into Google?"
      lead="Before you pick a name, find the words customers already search. Keyword Planner shows how many search each month. Google Trends shows if it's growing."
      controls={
        <Segmented
          options={[
            { value: "all", label: "All keywords" },
            { value: "sweet", label: "Find the sweet spot" },
          ]}
          value={mode}
          onChange={(v) => {
            setMode(v);
            if (v === "sweet") setSel(5);
          }}
        />
      }
    >
      <div className="grid h-full grid-cols-[1fr_30rem] gap-8">
        <div className="flex min-h-0 flex-col">
          <div className="grid grid-cols-[1fr_11rem_6.5rem] gap-4 px-4 pb-2 text-[1rem] font-semibold text-muted">
            <span>Keyword</span>
            <span>Searches a month</span>
            <span>Competition</span>
          </div>
          <ul className="flex flex-1 flex-col justify-between">
            {KEYWORDS.map((x, i) => {
              const dim = mode === "sweet" && !x.sweet;
              const active = sel === i;
              return (
                <li key={x.k}>
                  <button
                    type="button"
                    onClick={() => setSel(i)}
                    className={`grid w-full grid-cols-[1fr_11rem_6.5rem] items-center gap-4 rounded-md px-4 py-2.5 text-left transition-all duration-300 ${
                      active ? "bg-surface shadow-[0_0_0_2px_var(--accent)]" : "hover:bg-surface/60"
                    } ${dim ? "opacity-30" : ""}`}
                  >
                    <span className={`text-[1.3rem] font-semibold whitespace-nowrap text-ink ${dim ? "line-through decoration-2" : ""}`}>{x.k}</span>
                    <span className="flex items-center gap-3">
                      <span className="h-[0.9rem] flex-1 overflow-hidden rounded-full bg-line/60">
                        <motion.span
                          className="block h-full rounded-full bg-accent"
                          initial={{ width: 0 }}
                          animate={{ width: `${(x.vol / MAX_VOL) * 100}%` }}
                          transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: "easeOut" }}
                        />
                      </span>
                      <span className="w-[4.6rem] text-right font-mono text-[1.05rem] text-ink tabular-nums">{x.vol.toLocaleString("en-IN")}</span>
                    </span>
                    <span className={`justify-self-start rounded-full px-3 py-1 text-[0.95rem] font-bold ${COMP_STYLE[x.comp]}`}>{x.comp}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 px-4 text-[0.95rem] text-muted">Example numbers to show the method. Run your own words in the free tools.</p>
        </div>

        <div className="flex min-h-0 flex-col rounded-md bg-ink p-7 text-paper">
          <div className="text-[1.05rem] font-semibold opacity-60">Google Trends, last 12 months</div>
          <AnimatePresence mode="wait">
            <motion.div key={cur.k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <div className="mt-1 text-[1.7rem] leading-tight font-bold">“{cur.k}”</div>
              <div className="mt-2 text-[2.6rem] leading-none font-extrabold text-accent">{growth(cur.trend)}</div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-5 min-h-0 flex-1">
            <TrendChart trend={cur.trend} />
          </div>
          <div className="mt-2 flex justify-between text-[0.95rem] opacity-55">
            <span>Dec 2025</span>
            <span>Nov 2026</span>
          </div>
          <AnimatePresence mode="wait">
            {mode === "sweet" ? (
              <motion.p key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 text-[1.2rem] leading-snug">
                Fewer searches, but growing fast and nobody fighting for them. These words went into our home page, and into our name.
              </motion.p>
            ) : (
              <motion.p key="h" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 flex items-center gap-2 text-[1.1rem] opacity-70">
                <MousePointerClick className="h-[1.15rem] w-[1.15rem] text-accent" /> Click a keyword to see its trend. Then find the sweet spot.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Name it: everything into one Claude chat, then check the domains.     */
/* Domain results are real WHOIS records, checked 12 Dec 2026.           */
/* wearshoot.com was registered 29 Nov 2026, 12:12 UTC = 5:42 pm IST.    */
/* ------------------------------------------------------------------ */

const PROMPT =
  "Here's our research: the keywords and trends, the competitors and their gaps. Give us names for the product. Short, easy to say in Hindi and English, and close to what sellers search.";
const REPLY =
  "From your keywords: ModelShoot, CatalogShoot, ShootKaro, FitShoot, WearShoot. My pick is WearShoot. 'Wear' is the clothes, 'shoot' is the photoshoot they already search for. Two short words anyone can say.";
const DOMAINS: { d: string; since?: number }[] = [
  { d: "modelshoot.com", since: 2003 },
  { d: "photoshoot.ai", since: 2022 },
  { d: "catalogshoot.com", since: 2013 },
  { d: "shootkaro.com", since: 2022 },
  { d: "fitshoot.com" },
  { d: "wearshoot.com" },
];

// Timeline in 100 ms ticks.
const T_PROMPT = 3;
const T_REPLY = 9;
const CHARS_PER_TICK = 6;
const T_REPLY_END = T_REPLY + Math.ceil(REPLY.length / CHARS_PER_TICK);
const T_DOMAINS = T_REPLY_END + 4;
const PER_DOMAIN = 8;
const T_BUY = T_DOMAINS + DOMAINS.length * PER_DOMAIN + 4;
const T_END = T_BUY + 2;

export function NameIt() {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (t >= T_END) return;
    const id = setTimeout(() => setT((x) => x + 1), 100);
    return () => clearTimeout(id);
  }, [t]);

  const replyText = REPLY.slice(0, Math.max(0, (t - T_REPLY) * CHARS_PER_TICK));
  const dt = t - T_DOMAINS;
  const doneCount = dt < 0 ? 0 : Math.min(DOMAINS.length, Math.floor(dt / PER_DOMAIN));
  const typingIdx = dt >= 0 && doneCount < DOMAINS.length ? doneCount : -1;
  const typing = typingIdx >= 0 ? DOMAINS[typingIdx].d.slice(0, Math.ceil(((dt % PER_DOMAIN) + 1) * (DOMAINS[typingIdx].d.length / (PER_DOMAIN - 2)))) : doneCount ? DOMAINS[doneCount - 1].d : "";
  const bought = t >= T_BUY;

  return (
    <SlideFrame
      title="Name it, then grab the domain"
      lead="We gave Claude everything from the research in one chat and asked for names. Then we checked each one on instantdomainsearch.com, which answers as you type."
      controls={
        <button type="button" onClick={() => setT(0)} className="rounded-full border border-line bg-surface px-5 py-2.5 text-[1.1rem] font-semibold text-ink hover:border-ink">
          Replay
        </button>
      }
    >
      <div className="grid h-full grid-cols-[1fr_1fr] gap-8">
        {/* Chat */}
        <div className="flex min-h-0 flex-col gap-4 rounded-md border border-line bg-surface p-6">
          <div className="text-[1.05rem] font-semibold text-muted">Our chat with Claude</div>
          <AnimatePresence>
            {t >= T_PROMPT && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="ml-10 self-end rounded-md rounded-br-none bg-ink px-5 py-4 text-[1.2rem] leading-snug text-paper"
              >
                {PROMPT}
              </motion.div>
            )}
          </AnimatePresence>
          {t >= T_REPLY && (
            <div className="mr-6 flex gap-3">
              <span className="flex h-[2.4rem] w-[2.4rem] shrink-0 items-center justify-center rounded-full bg-accent text-[var(--on-accent)]">
                <Sparkles className="h-[1.3rem] w-[1.3rem]" />
              </span>
              <p className="text-[1.3rem] leading-snug text-ink">
                {replyText}
                {t < T_REPLY_END && <span className="ml-0.5 inline-block h-[1.2rem] w-[0.5rem] translate-y-[0.15rem] animate-pulse bg-ink" />}
              </p>
            </div>
          )}
          <AnimatePresence>
            {t >= T_PROMPT && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-auto">
                <div className="text-[1rem] font-semibold text-muted">What we pasted in</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["7 keywords and their trends", "5 competitor teardowns", "6 gaps we found", "Who the customer is"].map((c) => (
                    <span key={c} className="rounded-full border border-line px-3.5 py-1.5 text-[1rem] font-semibold text-ink">{c}</span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Domain search */}
        <div className="flex min-h-0 flex-col">
          <div className="flex items-center gap-3 rounded-full border-2 border-ink bg-surface px-6 py-3.5">
            <Search className="h-[1.5rem] w-[1.5rem] text-muted" />
            <span className="font-mono text-[1.6rem] text-ink">
              {typing}
              {typingIdx >= 0 && <span className="ml-0.5 inline-block h-[1.5rem] w-[0.15rem] translate-y-[0.2rem] animate-pulse bg-ink" />}
            </span>
          </div>
          <ul className="mt-4 flex flex-col gap-2">
            {DOMAINS.slice(0, doneCount).map((x) => {
              const ours = x.d === "wearshoot.com";
              return (
                <motion.li
                  key={x.d}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex items-center justify-between rounded-md px-5 py-2.5 ${ours ? "bg-accent text-[var(--on-accent)]" : "bg-surface"}`}
                >
                  <span className={`font-mono text-[1.35rem] ${x.since ? "text-muted line-through" : "font-bold"}`}>{x.d}</span>
                  {x.since ? (
                    <span className="flex items-center gap-2 text-[1.05rem] font-semibold text-[#c62a2f]">
                      <X className="h-[1.2rem] w-[1.2rem]" strokeWidth={3} /> Taken since {x.since}
                    </span>
                  ) : (
                    <span className={`flex items-center gap-2 text-[1.05rem] font-bold ${ours ? "" : "text-[#0f7a4a]"}`}>
                      <Check className="h-[1.2rem] w-[1.2rem]" strokeWidth={3} /> {ours && bought ? "Bought" : "Free"}
                    </span>
                  )}
                </motion.li>
              );
            })}
          </ul>
          <div className="mt-auto">
            <AnimatePresence>
              {bought && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="rounded-md bg-ink px-6 py-4 text-paper"
                >
                  <div className="text-[1.5rem] leading-tight font-bold">Bought Sunday 29 Nov, 5:42 pm.</div>
                  <div className="mt-1 text-[1.15rem] opacity-75">First line of code at 5:50 pm. A .com costs about ₹1,000 a year.</div>
                </motion.div>
              )}
            </AnimatePresence>
            <p className="mt-2 text-[0.9rem] text-muted">Taken or free: real domain records, checked 12 Dec 2026.</p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
