"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  MonitorSpeaker,
  ScrollText,
  X,
} from "lucide-react";
import { OUTLINE } from "@/deck/outline";
import { PARTS, SPEAKERS, type PartId } from "@/deck/config";
import { SCRIPT } from "@/deck/script";
import { SLIDE_COMPONENTS } from "@/deck/slides";
import { DeckContext, type Theme } from "@/deck/DeckContext";
import { openChannel, type SyncMessage } from "@/deck/sync";
import { ON_COLOR } from "@/slides/shared";

const ACCENT: Record<PartId, { accent: string; deep: string; on: string }> = {
  0: { accent: "var(--ink)", deep: "var(--ink)", on: "var(--paper)" },
  1: { accent: "var(--p1)", deep: "var(--p1-deep)", on: ON_COLOR[1] },
  2: { accent: "var(--p2)", deep: "var(--p2-deep)", on: ON_COLOR[2] },
  3: { accent: "var(--p3)", deep: "var(--p3-deep)", on: ON_COLOR[3] },
};

function readHash(): number {
  if (typeof window === "undefined") return 0;
  const n = parseInt(window.location.hash.replace("#", ""), 10);
  return Number.isFinite(n) && n >= 1 && n <= OUTLINE.length ? n - 1 : 0;
}

export default function SlideDeck() {
  const [index, setIndex] = useState(0);
  const [theme, setTheme] = useState<Theme>("light");
  const [showNotes, setShowNotes] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [chrome, setChrome] = useState(false);
  const channel = useRef<BroadcastChannel | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const slide = OUTLINE[index];
  const accent = ACCENT[slide.part];
  const Component = SLIDE_COMPONENTS[slide.key];

  // Restore the slide from the URL (#12) so a refresh keeps your place.
  useEffect(() => {
    setIndex(readHash());
    const onHash = () => setIndex(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const indexRef = useRef(0);
  useEffect(() => {
    indexRef.current = index;
    window.history.replaceState(null, "", `#${index + 1}`);
    channel.current?.postMessage({ type: "state", index } satisfies SyncMessage);
  }, [index]);

  // Presenter window sync.
  useEffect(() => {
    channel.current = openChannel((m) => {
      if (m.type === "goto") setIndex(Math.max(0, Math.min(OUTLINE.length - 1, m.index)));
      if (m.type === "hello") {
        channel.current?.postMessage({ type: "state", index: indexRef.current } satisfies SyncMessage);
      }
    });
    return () => channel.current?.close();
  }, []);

  // The theme token lives on <html> so every element sees it.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const goTo = useCallback((i: number) => {
    if (i < 0 || i >= OUTLINE.length) return;
    setIndex(i);
    setShowGrid(false);
  }, []);
  const next = useCallback(() => setIndex((i) => Math.min(OUTLINE.length - 1, i + 1)), []);
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }, []);

  const openPresenter = useCallback(() => {
    window.open("/presenter", "deck-presenter", "width=1200,height=800");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (k === "ArrowRight" || k === "PageDown" || (k === " " && t?.tagName !== "BUTTON")) {
        e.preventDefault();
        next();
      } else if (k === "ArrowLeft" || k === "PageUp") {
        e.preventDefault();
        prev();
      } else if (k === "Home") goTo(0);
      else if (k === "End") goTo(OUTLINE.length - 1);
      else if (k === "n" || k === "N") setShowNotes((v) => !v);
      else if (k === "g" || k === "G") setShowGrid((v) => !v);
      else if (k === "f" || k === "F") toggleFullscreen();
      else if (k === "p" || k === "P") openPresenter();
      else if (k === "t" || k === "T") setTheme((v) => (v === "light" ? "dark" : "light"));
      else if (k === "Escape") {
        setShowGrid(false);
        setShowNotes(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, goTo, toggleFullscreen, openPresenter]);

  // Controls appear when the mouse moves and fade away while you talk.
  const wake = useCallback(() => {
    setChrome(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setChrome(false), 2200);
  }, []);

  const controls = useMemo(() => ({ theme, setTheme, next }), [theme, next]);

  const script = SCRIPT[slide.key];
  const partLabel = slide.part === 0 ? "All three" : `Part ${slide.part}: ${PARTS[slide.part].long}`;

  return (
    <DeckContext.Provider value={controls}>
      <MotionConfig reducedMotion="user">
        <div
          onMouseMove={wake}
          className="relative h-screen w-screen overflow-hidden bg-paper text-ink"
          style={
            {
              "--accent": accent.accent,
              "--accent-deep": accent.deep,
              "--on-accent": accent.on,
            } as React.CSSProperties
          }
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              key={slide.key}
              aria-label={slide.title}
              initial={slide.bleed && slide.part !== 0 ? { clipPath: "inset(100% 0 0 0)" } : { opacity: 0 }}
              animate={slide.bleed && slide.part !== 0 ? { clipPath: "inset(0% 0 0 0)" } : { opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: slide.bleed && slide.part !== 0 ? 0.55 : 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-0 ${slide.bleed ? "" : "px-[5rem] pt-[3.5rem] pb-[4.5rem]"}`}
            >
              {Component ? (
                <Component />
              ) : (
                <div className="flex h-full items-center justify-center text-[2rem] text-muted">{slide.title}</div>
              )}
            </motion.section>
          </AnimatePresence>

          {/* Footer: where we are in the talk */}
          {!slide.bleed && (
            <div className="pointer-events-none absolute inset-x-[5rem] bottom-[1.4rem] flex items-center justify-between text-[0.95rem] text-muted">
              <span className="flex items-center gap-2.5">
                <span className="h-[0.7rem] w-[0.7rem] rounded-full bg-accent" />
                {partLabel}
                {slide.part !== 0 && <span className="text-muted/70">with {PARTS[slide.part].speaker}</span>}
              </span>
              <span className="tabular-nums">
                {index + 1} / {OUTLINE.length}
              </span>
            </div>
          )}

          {/* Progress: one segment per slide, coloured by part */}
          <div className="absolute inset-x-0 bottom-0 flex h-[0.3rem] gap-px">
            {OUTLINE.map((s, i) => (
              <div
                key={s.key}
                className="h-full flex-1 transition-colors duration-300"
                style={{
                  background: i <= index ? (s.part === 0 ? "var(--ink)" : PARTS[s.part].color) : "var(--line)",
                }}
              />
            ))}
          </div>

          {/* Hover controls */}
          <AnimatePresence>
            {chrome && (
              <motion.nav
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.18 }}
                onMouseEnter={() => hideTimer.current && clearTimeout(hideTimer.current)}
                className="absolute bottom-[3.2rem] left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-surface p-1 shadow-lg"
              >
                <ChromeButton label="Previous (←)" onClick={prev}>
                  <ChevronLeft />
                </ChromeButton>
                <ChromeButton label="Next (→)" onClick={next}>
                  <ChevronRight />
                </ChromeButton>
                <span className="mx-1 h-5 w-px bg-line" />
                <ChromeButton label="All slides (G)" onClick={() => setShowGrid(true)}>
                  <LayoutGrid />
                </ChromeButton>
                <ChromeButton label="Speaker notes (N)" onClick={() => setShowNotes((v) => !v)}>
                  <ScrollText />
                </ChromeButton>
                <ChromeButton label="Presenter window (P)" onClick={openPresenter}>
                  <MonitorSpeaker />
                </ChromeButton>
                <ChromeButton label="Fullscreen (F)" onClick={toggleFullscreen}>
                  <Maximize2 />
                </ChromeButton>
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Speaker notes (for practising on one screen) */}
          <AnimatePresence>
            {showNotes && script && (
              <motion.aside
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.2 }}
                className="absolute right-[2rem] bottom-[3rem] z-40 max-h-[80%] w-[34rem] overflow-y-auto rounded-md border border-line bg-surface p-6 text-ink shadow-2xl"
              >
                <div className="mb-3 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[1rem] text-muted">
                      {slide.part === 0 && script.who ? `${SPEAKERS[script.who]} speaks` : partLabel}, about {script.minutes} min
                    </div>
                    <div className="text-[1.3rem] font-bold">{slide.title}</div>
                  </div>
                  <button type="button" onClick={() => setShowNotes(false)} aria-label="Close notes" className="p-1 text-muted hover:text-ink">
                    <X className="h-[1.3rem] w-[1.3rem]" />
                  </button>
                </div>
                <p className="mb-3 text-[1.05rem] font-semibold">If you blank: {script.remember}</p>
                <div className="space-y-3 text-[1.05rem] leading-relaxed">
                  {script.say.map((s, i) => (
                    <p key={i}>{s}</p>
                  ))}
                </div>
                {script.yourStory && (
                  <p className="mt-4 rounded-sm border-l-4 border-accent p-3 text-[1rem]">
                    <strong>Your own moment: </strong>
                    {script.yourStory}
                  </p>
                )}
                {script.do && (
                  <p className="mt-4 rounded-sm bg-paper p-3 text-[1rem]">
                    <strong>Do: </strong>
                    {script.do}
                  </p>
                )}
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Slide overview */}
          <AnimatePresence>
            {showGrid && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 overflow-y-auto bg-paper/95 px-[5rem] py-[3rem] backdrop-blur-sm"
                onClick={() => setShowGrid(false)}
              >
                <div className="grid grid-cols-4 gap-8" onClick={(e) => e.stopPropagation()}>
                  {([0, 1, 2, 3] as PartId[]).map((p) => (
                    <div key={p}>
                      <div className="mb-3 flex items-center gap-2 text-[1.2rem] font-bold">
                        <span className="h-3 w-3 rounded-full" style={{ background: p === 0 ? "var(--ink)" : PARTS[p].color }} />
                        {p === 0 ? "Opening and finale" : `Part ${p}: ${PARTS[p].long}`}
                      </div>
                      <ul className="space-y-1">
                        {OUTLINE.map((s, i) =>
                          s.part === p ? (
                            <li key={s.key}>
                              <button
                                type="button"
                                onClick={() => goTo(i)}
                                className={`w-full rounded-sm px-3 py-1.5 text-left text-[1rem] ${
                                  i === index ? "bg-ink text-paper" : "text-ink hover:bg-surface"
                                }`}
                              >
                                <span className="mr-2 tabular-nums text-muted">{i + 1}</span>
                                {s.title}
                              </button>
                            </li>
                          ) : null
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-10 text-[1rem] text-muted">
                  Keys: ← → or a clicker to move, G slides, N notes, P presenter window, F fullscreen, T dark or light, Esc close.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </DeckContext.Provider>
  );
}

function ChromeButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactElement<{ className?: string }>;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className="flex h-[2.6rem] w-[2.6rem] items-center justify-center rounded-full text-ink hover:bg-paper"
    >
      {React.cloneElement(children, { className: "h-[1.2rem] w-[1.2rem]" })}
    </button>
  );
}
