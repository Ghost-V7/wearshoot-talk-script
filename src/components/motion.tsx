import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Lock, RotateCcw } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Terminal: types out a session line by line.                         */
/* An illustration of an agent session, not a copy of any product UI.  */

export type TermLine =
  | { kind: "cmd"; text: string } // shell command the person types
  | { kind: "you"; text: string } // what the person asks the agent
  | { kind: "agent"; text: string } // what the agent says
  | { kind: "tool"; text: string } // an action the agent takes (edit, run)
  | { kind: "out"; text: string } // plain output
  | { kind: "ok"; text: string }
  | { kind: "err"; text: string }
  | { kind: "gap" };

const TYPED = new Set(["cmd", "you"]);

export function Terminal({
  lines,
  title = "Terminal",
  className = "",
  speed = 1,
  autoPlay = true,
  onStep,
}: {
  onStep?: (step: number) => void;
  lines: TermLine[];
  title?: string;
  className?: string;
  speed?: number;
  autoPlay?: boolean;
}) {
  const [run, setRun] = useState(autoPlay ? 1 : 0);
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!run) return;
    setStep(0);
    setChars(0);
  }, [run]);

  useEffect(() => {
    if (!run || step >= lines.length) return;
    const line = lines[step];
    const text = "text" in line ? line.text : "";
    if (TYPED.has(line.kind) && chars < text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 28 / speed);
      return () => clearTimeout(t);
    }
    const pause = TYPED.has(line.kind) ? 450 : line.kind === "gap" ? 250 : line.kind === "tool" ? 520 : 380;
    const t = setTimeout(() => {
      setStep((s) => s + 1);
      setChars(0);
    }, pause / speed);
    return () => clearTimeout(t);
  }, [run, step, chars, lines, speed]);

  const stepRef = useRef(onStep);
  stepRef.current = onStep;
  useEffect(() => {
    stepRef.current?.(run ? step : -1);
  }, [run, step]);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" });
  }, [step]);

  const done = step >= lines.length;

  return (
    <div className={`flex flex-col overflow-hidden rounded-md bg-[#101217] shadow-[0_1.5rem_3rem_-1.5rem_rgba(10,12,20,0.6)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 font-mono text-[0.85rem] text-white/50">{title}</span>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.85rem] text-white/60 hover:bg-white/10 hover:text-white"
        >
          <RotateCcw className="h-[0.9rem] w-[0.9rem]" />
          {run ? "Replay" : "Play"}
        </button>
      </div>
      <div ref={body} className="min-h-0 flex-1 overflow-hidden px-5 py-4 font-mono text-[1.02rem] leading-[1.6] text-[#e4e6eb]">
        {lines.slice(0, run ? step + 1 : 0).map((line, i) => {
          if (line.kind === "gap") return <div key={i} className="h-3" />;
          const current = i === step && !done;
          const text = TYPED.has(line.kind) && current ? line.text.slice(0, chars) : line.text;
          return (
            <motion.div
              key={`${run}-${i}`}
              initial={TYPED.has(line.kind) ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.18 }}
              className="whitespace-pre-wrap"
            >
              {line.kind === "cmd" && <span className="text-[#7ee2a8]">$ </span>}
              {line.kind === "you" && <span className="text-[#ffc53d]">› </span>}
              {line.kind === "agent" && <span className="text-[#8a9dff]">● </span>}
              {line.kind === "tool" && <span className="text-white/40">  ⎿ </span>}
              {line.kind === "ok" && <span className="text-[#7ee2a8]">✓ </span>}
              {line.kind === "err" && <span className="text-[#ff7d7d]">✗ </span>}
              <span
                className={
                  line.kind === "you"
                    ? "font-semibold text-white"
                    : line.kind === "tool"
                      ? "text-[#9fb0ff]"
                      : line.kind === "out"
                        ? "text-white/55"
                        : line.kind === "ok"
                          ? "text-[#7ee2a8]"
                          : line.kind === "err"
                            ? "text-[#ff9b9b]"
                            : ""
                }
              >
                {text}
              </span>
              {current && TYPED.has(line.kind) && (
                <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-pulse bg-white/80" />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function BrowserFrame({
  url,
  secure = true,
  children,
  className = "",
}: {
  url: React.ReactNode;
  secure?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-md border border-line bg-surface shadow-[0_1.5rem_3rem_-1.8rem_rgba(10,12,20,0.5)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-line bg-paper/60 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-line" />
          <span className="h-3 w-3 rounded-full bg-line" />
          <span className="h-3 w-3 rounded-full bg-line" />
        </span>
        <span className="flex flex-1 items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-[0.95rem] text-muted ring-1 ring-line">
          {secure && <Lock className="h-[0.9rem] w-[0.9rem] text-p3-deep" />}
          <span className="truncate">{url}</span>
        </span>
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The agent loop: a dot travels around the steps.                     */

export function LoopCycle({ steps, size = 30 }: { steps: { name: string; detail: string }[]; size?: number }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 1500);
    return () => clearInterval(t);
  }, [auto, steps.length]);

  const r = size / 2 - 4; // rem
  return (
    <div className="relative" style={{ width: `${size}rem`, height: `${size}rem` }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="50" cy="50" r={((r / size) * 100).toFixed(2)} fill="none" stroke="var(--line)" strokeWidth="0.6" strokeDasharray="1.5 1.5" />
      </svg>
      {steps.map((s, i) => {
        const a = (i / steps.length) * Math.PI * 2 - Math.PI / 2;
        const x = size / 2 + Math.cos(a) * r;
        const y = size / 2 + Math.sin(a) * r;
        const on = i === active;
        return (
          <button
            key={s.name}
            type="button"
            onClick={() => {
              setAuto(false);
              setActive(i);
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}rem`, top: `${y}rem` }}
          >
            <motion.span
              animate={{ scale: on ? 1.12 : 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className={`flex h-[6.2rem] w-[6.2rem] items-center justify-center rounded-full text-[1.2rem] font-bold transition-colors ${
                on ? "bg-accent text-[var(--on-accent)]" : "border-2 border-line bg-surface text-ink"
              }`}
            >
              {s.name}
            </motion.span>
          </button>
        );
      })}
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="max-w-[13rem] text-center text-[1.15rem] leading-snug text-ink"
          >
            {steps[active].detail}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pipeline: steps light up one after another when run.               */

export function Pipeline({
  steps,
  run,
  stepMs = 900,
  onDone,
}: {
  steps: { icon: React.ReactNode; name: string; detail: string }[];
  run: number;
  stepMs?: number;
  onDone?: () => void;
}) {
  const [reached, setReached] = useState(-1);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    if (!run) {
      setReached(-1);
      return;
    }
    setReached(0);
    const timers = steps.map((_, i) =>
      setTimeout(() => {
        setReached(i + 1);
        if (i === steps.length - 1) doneRef.current?.();
      }, (i + 1) * stepMs)
    );
    return () => timers.forEach(clearTimeout);
  }, [run, steps, stepMs]);

  return (
    <div className="relative flex items-start justify-between">
      <div className="absolute top-[3rem] right-[6rem] left-[6rem] h-[0.3rem] rounded-full bg-line" />
      <motion.div
        className="absolute top-[3rem] left-[6rem] h-[0.3rem] rounded-full bg-accent"
        animate={{ width: reached <= 0 ? "0%" : `calc(${(Math.min(reached, steps.length) - 1) / (steps.length - 1)} * (100% - 12rem))` }}
        transition={{ duration: stepMs / 1000, ease: "linear" }}
      />
      {steps.map((s, i) => {
        const state = reached > i ? "done" : reached === i ? "now" : "todo";
        return (
          <div key={s.name} className="relative flex w-[12rem] flex-col items-center text-center">
            <motion.div
              animate={{ scale: state === "now" ? 1.08 : 1 }}
              className={`flex h-[6rem] w-[6rem] items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                state === "todo" ? "border-line bg-surface text-muted" : "border-accent bg-accent text-[var(--on-accent)]"
              }`}
            >
              {state === "done" ? <Check className="h-[2.2rem] w-[2.2rem]" strokeWidth={3} /> : s.icon}
            </motion.div>
            <div className="mt-3 text-[1.45rem] font-bold text-ink">{s.name}</div>
            <div className="mt-1 text-[1.15rem] leading-snug text-muted">{s.detail}</div>
          </div>
        );
      })}
    </div>
  );
}
