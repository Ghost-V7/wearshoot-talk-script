import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CreditCard, FileCheck2, MousePointerClick, ShieldCheck, Wallet, X } from "lucide-react";
import { Hint, Segmented, SlideFrame } from "@/components/kit";
import { BrowserFrame } from "@/components/motion";
import { SHOTS } from "./media";

/* ------------------------------------------------------------------ */
/* Drag to compare: the seller's phone photo under, WearShoot's result over. */

function DragCompare({ input, result, label }: { input: string; result: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  const move = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  }, []);

  // Small hint wiggle on arrival, so the class sees it can move.
  useEffect(() => {
    setPos(50);
    const a = setTimeout(() => setPos(72), 350);
    const b = setTimeout(() => setPos(28), 1050);
    const c = setTimeout(() => setPos(50), 1750);
    return () => [a, b, c].forEach(clearTimeout);
  }, [input]);

  return (
    <div
      ref={box}
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        setDragging(true);
        move(e.clientX);
      }}
      onPointerMove={(e) => dragging && move(e.clientX)}
      onPointerUp={() => setDragging(false)}
      className="relative h-full cursor-ew-resize touch-none overflow-hidden rounded-md bg-[#101217] select-none"
    >
      <img src={input} alt={`${label}, seller's phone photo`} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      <motion.div
        className="absolute inset-0"
        animate={{ clipPath: `inset(0 0 0 ${pos}%)` }}
        transition={dragging ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 20 }}
      >
        <img src={result} alt={`${label}, model photo by WearShoot`} draggable={false} className="h-full w-full object-cover object-top" />
      </motion.div>
      <motion.div
        className="absolute top-0 bottom-0 w-[0.3rem] -translate-x-1/2 bg-white shadow-[0_0_1.2rem_rgba(0,0,0,0.4)]"
        animate={{ left: `${pos}%` }}
        transition={dragging ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 20 }}
      >
        <span className="absolute top-1/2 left-1/2 flex h-[3.6rem] w-[3.6rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[1.4rem] font-bold text-ink shadow-lg">
          ↔
        </span>
      </motion.div>
      <span className="absolute top-4 left-4 rounded-full bg-black/65 px-4 py-1.5 text-[1rem] font-semibold text-white">Seller's phone photo</span>
      <span className="absolute top-4 right-4 rounded-full bg-p3 px-4 py-1.5 text-[1rem] font-semibold text-ink">WearShoot, 2 minutes later</span>
    </div>
  );
}

export function Problem() {
  const [i, setI] = useState(0);
  const s = SHOTS[i];
  return (
    <SlideFrame
      title="The problem: photos on a bed don't sell"
      lead="Small clothing sellers on Instagram, WhatsApp and Meesho need photos on a model. A real shoot means a model, a photographer, a studio, and days of waiting."
    >
      <div className="grid h-full grid-cols-[1fr_20rem] gap-8">
        <DragCompare input={s.input} result={s.result} label={s.label} />
        <div className="flex flex-col gap-3">
          {SHOTS.map((x, j) => (
            <button
              key={x.key}
              type="button"
              onClick={() => setI(j)}
              className={`flex items-center gap-4 rounded-md p-2 text-left transition-colors ${j === i ? "bg-accent text-[var(--on-accent)]" : "hover:bg-surface"}`}
            >
              <img src={x.input} alt="" className="h-[4.6rem] w-[4.6rem] shrink-0 rounded-md object-cover" />
              <span className="text-[1.25rem] leading-tight font-bold">{x.label}</span>
            </button>
          ))}
          <div className="mt-auto">
            <Hint>Drag the line across the photo</Hint>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */
/* A tour of the real site: auto-scrolling screenshot, phone view, or the live site. */

export function AutoScroll({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const el = box.current;
      if (el) {
        el.scrollTop += ((t - last) / 1000) * 140;
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 1) el.scrollTop = 0;
      }
      last = t;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [auto]);
  return (
    <div className="relative h-full">
      <div ref={box} onWheel={() => setAuto(false)} onPointerDown={() => setAuto(false)} className="h-full overflow-y-auto [scrollbar-width:none]">
        <img src={src} alt={alt} className="block w-full" draggable={false} />
      </div>
      {!auto && (
        <button
          type="button"
          onClick={() => setAuto(true)}
          className="absolute right-4 bottom-4 rounded-full bg-ink px-4 py-2 text-[0.95rem] font-semibold text-paper shadow-lg"
        >
          Auto-scroll
        </button>
      )}
    </div>
  );
}

export function SiteTour() {
  const [v, setV] = useState<"desktop" | "phone" | "live">("desktop");
  return (
    <SlideFrame
      title="What two days built"
      lead="The real wearshoot.com: try-before-sign-up, real results, sizes, pricing, a WhatsApp button. Scroll it yourself, or open the live site."
      controls={
        <Segmented
          options={[
            { value: "desktop", label: "Laptop" },
            { value: "phone", label: "Phone" },
            { value: "live", label: "Live site" },
          ]}
          value={v}
          onChange={setV}
        />
      }
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={v}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.25 }}
          className="flex h-full justify-center"
        >
          {v === "phone" ? (
            <div className="flex h-full items-center gap-12">
              <div className="h-full w-[19rem] overflow-hidden rounded-[2.4rem] border-[0.5rem] border-[#1b1d22] bg-white shadow-[0_1.5rem_3rem_-1.5rem_rgba(10,12,20,0.5)]">
                <img src="/shots/home-mobile.jpg" alt="wearshoot.com on a phone" className="h-full w-full object-cover object-top" />
              </div>
              <ul className="max-w-[26rem] space-y-5 text-[1.5rem] leading-snug text-ink">
                <li>Most sellers live on their phone, so it was designed for phones first.</li>
                <li>Hindi line under the headline. A sticky "Try free" and WhatsApp bar.</li>
                <li className="text-muted">Tested on a cheap Android before launch.</li>
              </ul>
            </div>
          ) : (
            <BrowserFrame url={<span className="font-semibold text-ink">wearshoot.com</span>} className="h-full w-full">
              {v === "live" ? (
                <iframe src="https://wearshoot.com" title="wearshoot.com, live" className="absolute inset-0 h-full w-full border-0 bg-white" />
              ) : (
                <div className="absolute inset-0">
                  <AutoScroll src="/shots/home-full.jpg" alt="The full wearshoot.com home page" />
                </div>
              )}
            </BrowserFrame>
          )}
        </motion.div>
      </AnimatePresence>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const ic = "h-[1.7rem] w-[1.7rem]";
const PAY = [
  { icon: <MousePointerClick className={ic} />, name: "Seller picks a plan", detail: "on the pricing page" },
  { icon: <FileCheck2 className={ic} />, name: "Our server creates the order", detail: "the price comes from us, not the browser" },
  { icon: <Wallet className={ic} />, name: "They pay on Razorpay", detail: "UPI, card, or UPI Autopay for plans" },
  { icon: <ShieldCheck className={ic} />, name: "We verify it", detail: "webhook signature, then Razorpay's API" },
  { icon: <CreditCard className={ic} />, name: "Only now: photos added", detail: "the browser can lie, Razorpay can't" },
];

const THREATS = [
  { risk: "Leaked API keys", fix: "Keys only in the server's .env. Never in git." },
  { risk: "Fake 'payment done'", fix: "Signature check, plus asking Razorpay's API." },
  { risk: "Strangers on /admin", fix: "Admin only for emails on an allow-list." },
  { risk: "Bots spamming uploads", fix: "Rate limits per hour and per day." },
  { risk: "A deploy wipes data", fix: "Backup before every deploy, and every night." },
  { risk: "Database on the internet", fix: "Private Docker network. Only the app reaches it." },
];

export function PaySecure() {
  const [tab, setTab] = useState<"pay" | "safe">("pay");
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState<number[]>([]);
  useEffect(() => {
    if (tab !== "pay") return;
    setStep(0);
    const t = setInterval(() => setStep((s) => (s >= PAY.length ? s : s + 1)), 700);
    return () => clearInterval(t);
  }, [tab]);
  return (
    <SlideFrame
      title="Taking money, safely"
      lead="Razorpay for UPI and autopay. Security planned while building, not after launch."
      controls={
        <Segmented
          options={[
            { value: "pay", label: "Payments" },
            { value: "safe", label: "Security" },
          ]}
          value={tab}
          onChange={setTab}
        />
      }
    >
      <div className="grid h-full grid-cols-[1fr_1fr] gap-10">
        <BrowserFrame url="wearshoot.com/pricing" className="h-full">
          <img src="/shots/pricing.jpg" alt="The real WearShoot pricing page" className="absolute inset-0 h-full w-full object-cover object-[left_top]" />
        </BrowserFrame>
        <AnimatePresence mode="wait">
          {tab === "pay" ? (
            <motion.ol key="pay" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="flex flex-col justify-center gap-3">
              {PAY.map((p, i) => (
                <motion.li
                  key={p.name}
                  animate={{ opacity: i < step ? 1 : 0.25, x: i < step ? 0 : 12 }}
                  className="flex items-center gap-5 rounded-md bg-surface px-5 py-3.5"
                >
                  <span className={`flex h-[3.2rem] w-[3.2rem] shrink-0 items-center justify-center rounded-full ${i < step ? "bg-accent text-[var(--on-accent)]" : "border-2 border-line text-muted"}`}>
                    {i < step - 1 ? <Check className={ic} strokeWidth={3} /> : p.icon}
                  </span>
                  <span>
                    <span className="block text-[1.45rem] leading-tight font-bold text-ink">{p.name}</span>
                    <span className="text-[1.1rem] text-muted">{p.detail}</span>
                  </span>
                </motion.li>
              ))}
            </motion.ol>
          ) : (
            <motion.ul key="safe" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="flex flex-col justify-center gap-2.5">
              {THREATS.map((t, i) => {
                const on = open.includes(i);
                return (
                  <li key={t.risk}>
                    <button
                      type="button"
                      onClick={() => setOpen((o) => (on ? o.filter((x) => x !== i) : [...o, i]))}
                      className={`flex w-full items-center gap-4 rounded-md px-5 py-3.5 text-left transition-colors ${on ? "bg-accent text-[var(--on-accent)]" : "bg-surface"}`}
                    >
                      <span className={`flex h-[2.6rem] w-[2.6rem] shrink-0 items-center justify-center rounded-full ${on ? "bg-white/25" : "bg-[#e5484d] text-white"}`}>
                        {on ? <ShieldCheck className="h-[1.4rem] w-[1.4rem]" /> : <X className="h-[1.4rem] w-[1.4rem]" strokeWidth={3} />}
                      </span>
                      <span className="text-[1.4rem] leading-snug font-bold">{on ? t.fix : t.risk}</span>
                    </button>
                  </li>
                );
              })}
              <Hint>Click a risk to see how we blocked it</Hint>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const TOOLS = [
  { key: "meesho", label: "Profit calculator", shot: "/shots/tool-meesho.jpg", url: "https://wearshoot.com/tools/meesho-profit-calculator", path: "tools/meesho-profit-calculator" },
  { key: "resizer", label: "Image resizer", shot: "/shots/tool-resizer.jpg", url: "https://wearshoot.com/tools/marketplace-image-resizer", path: "tools/marketplace-image-resizer" },
  { key: "size", label: "Size chart maker", shot: "/shots/tool-size.jpg", url: "https://wearshoot.com/tools/size-chart-maker", path: "tools/size-chart-maker" },
] as const;

export function FreeTools() {
  const [k, setK] = useState(0);
  const [live, setLive] = useState(false);
  const t = TOOLS[k];
  return (
    <SlideFrame
      title="Free tools that bring sellers from Google"
      lead="Our rivals get search traffic this way, so we copied the idea. Each tool is free, needs no sign-up, and ends with 'Try WearShoot'."
      controls={
        <div className="flex items-center gap-3">
          <Segmented options={TOOLS.map((x, i) => ({ value: String(i), label: x.label }))} value={String(k)} onChange={(v) => setK(Number(v))} size="sm" />
          <button
            type="button"
            onClick={() => setLive((l) => !l)}
            className={`rounded-full px-5 py-2.5 text-[1rem] font-semibold whitespace-nowrap ${live ? "bg-accent text-[var(--on-accent)]" : "border-2 border-line bg-surface text-ink"}`}
          >
            {live ? "Live" : "Use it live"}
          </button>
        </div>
      }
    >
      <BrowserFrame url={`wearshoot.com/${t.path}`} className="h-full">
        <AnimatePresence mode="wait">
          {live ? (
            <motion.iframe
              key={`live-${t.key}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              src={t.url}
              title={`${t.label}, live`}
              className="absolute inset-0 h-full w-full border-0 bg-white"
            />
          ) : (
            <motion.img
              key={`shot-${t.key}`}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              src={t.shot}
              alt={`${t.label} on wearshoot.com`}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          )}
        </AnimatePresence>
      </BrowserFrame>
    </SlideFrame>
  );
}

/* ------------------------------------------------------------------ */

const POSTS = [
  { src: "/shots/ig-post-nine-products.jpg", alt: "Instagram post: nine products on models" },
  { src: "/shots/ig-post-floral-saree.jpg", alt: "Instagram post: floral saree" },
  { src: "/shots/ig-post-yellow-sharara.jpg", alt: "Instagram post: mustard sharara" },
  { src: "/shots/ig-post-navy-coord.jpg", alt: "Instagram post: ombre co-ord" },
  { src: "/shots/ig-post-blue-saree.jpg", alt: "Instagram post: sky-blue saree" },
  { src: "/shots/ig-christmas-sale-story.jpg", alt: "Instagram story: Christmas sale" },
];

export function Marketing() {
  const [big, setBig] = useState<number | null>(null);
  return (
    <SlideFrame
      title="Marketing made with code"
      lead="Every reel and post is a React component rendered with Remotion. Change the offer in one line, and every video updates. Then an AI agent posts them everywhere."
    >
      <div className="relative grid h-full grid-cols-[17rem_1fr] gap-8">
        <div className="h-full overflow-hidden rounded-[2.2rem] border-[0.45rem] border-[#1b1d22] bg-black">
          <video src="/video/reel.mp4" autoPlay muted loop playsInline className="h-full w-full object-cover" />
        </div>
        <div className="grid min-h-0 grid-cols-3 grid-rows-2 gap-4">
          {POSTS.map((p, i) => (
            <motion.button
              key={p.src}
              type="button"
              layoutId={`post-${i}`}
              onClick={() => setBig(i)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07 }}
              className="min-h-0 overflow-hidden rounded-md bg-surface"
            >
              <img src={p.src} alt={p.alt} className="h-full w-full object-cover object-top" />
            </motion.button>
          ))}
        </div>
        <AnimatePresence>
          {big !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBig(null)}
              className="absolute inset-0 z-10 flex items-center justify-center bg-paper/85 backdrop-blur-sm"
            >
              <motion.img layoutId={`post-${big}`} src={POSTS[big].src} alt={POSTS[big].alt} className="h-full max-w-full rounded-md object-contain shadow-2xl" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SlideFrame>
  );
}
