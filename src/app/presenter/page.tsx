"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { OUTLINE } from "@/deck/outline";
import { SCRIPT } from "@/deck/script";
import { PARTS, PART_TARGET_MIN, SPEAKERS, type PartId } from "@/deck/config";
import { openChannel, type SyncMessage } from "@/deck/sync";

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function Presenter() {
  const [index, setIndex] = useState(0);
  const [connected, setConnected] = useState(false);
  const [running, setRunning] = useState(false);
  const [total, setTotal] = useState(0);
  const [perPart, setPerPart] = useState<Record<PartId, number>>({ 0: 0, 1: 0, 2: 0, 3: 0 });
  const channel = useRef<BroadcastChannel | null>(null);

  const slide = OUTLINE[index];
  const script = SCRIPT[slide.key];
  const next = OUTLINE[index + 1];

  useEffect(() => {
    document.documentElement.classList.add("presenter-root");
    document.title = "Presenter view";
    channel.current = openChannel((m: SyncMessage) => {
      if (m.type === "state") {
        setIndex(m.index);
        setConnected(true);
      }
    });
    channel.current?.postMessage({ type: "hello" } satisfies SyncMessage);
    return () => channel.current?.close();
  }, []);

  const goto = useCallback((i: number) => {
    const clamped = Math.max(0, Math.min(OUTLINE.length - 1, i));
    setIndex(clamped);
    channel.current?.postMessage({ type: "goto", index: clamped } satisfies SyncMessage);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        goto(index + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goto(index - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goto, index]);

  // Timers: total talk time, plus time spent in each part.
  useEffect(() => {
    if (!running) return;
    const part = slide.part;
    const id = setInterval(() => {
      setTotal((t) => t + 1);
      setPerPart((p) => ({ ...p, [part]: p[part] + 1 }));
    }, 1000);
    return () => clearInterval(id);
  }, [running, slide.part]);

  const speaking =
    slide.part === 0 ? (script?.who ? SPEAKERS[script.who] : "All three") : PARTS[slide.part].speaker;
  const partColor = slide.part === 0 ? "#16181d" : PARTS[slide.part].color;

  return (
    <main className="min-h-screen bg-[#f4f5f7] p-8 text-[#16181d]">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-[15px]">
          <span className="h-3 w-3 rounded-full" style={{ background: partColor }} />
          <span className="font-semibold">
            {slide.part === 0 ? "Opening and finale" : `Part ${slide.part}: ${PARTS[slide.part].long}`}
          </span>
          <span className="text-[#5b616e]">Slide {index + 1} of {OUTLINE.length}</span>
          {!connected && (
            <span className="rounded-full bg-[#fff1c2] px-3 py-1 text-[13px]">
              Not linked yet: open the deck in another window, then press P there
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => goto(index - 1)} className="rounded-full border border-[#d3d7df] bg-white px-5 py-2 text-[15px] font-semibold">
            Previous
          </button>
          <button type="button" onClick={() => goto(index + 1)} className="rounded-full bg-[#16181d] px-6 py-2 text-[15px] font-semibold text-white">
            Next
          </button>
        </div>
      </header>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_320px]">
        <section>
          <div className="text-[15px] text-[#5b616e]">
            {speaking} speaks{script ? `, about ${script.minutes} min` : ""}
          </div>
          <h1 className="mt-1 text-[34px] leading-tight font-bold tracking-tight">{slide.title}</h1>
          {script && (
            <p className="mt-4 max-w-[760px] text-[19px] font-semibold">If you blank: {script.remember}</p>
          )}
          <div className="mt-5 max-w-[760px] space-y-4 text-[21px] leading-relaxed">
            {script?.say.map((s, i) => (
              <p key={i}>{s}</p>
            ))}
          </div>
          {script?.yourStory && (
            <p className="mt-6 max-w-[760px] rounded-xl border-2 border-dashed bg-white p-5 text-[18px] leading-relaxed" style={{ borderColor: partColor }}>
              <strong>Your own moment: </strong>
              {script.yourStory}
            </p>
          )}
          {script?.do && (
            <p className="mt-6 max-w-[760px] rounded-xl border-l-4 bg-white p-5 text-[18px] leading-relaxed" style={{ borderColor: partColor }}>
              <strong>Do: </strong>
              {script.do}
            </p>
          )}
        </section>

        <aside className="space-y-6">
          <div className="rounded-2xl bg-white p-5">
            <div className="text-[13px] text-[#5b616e]">Total time</div>
            <div className="text-[44px] font-bold tabular-nums">{fmt(total)}</div>
            <div className="mt-2 flex gap-2">
              <button type="button" onClick={() => setRunning((r) => !r)} className="rounded-full bg-[#16181d] px-4 py-1.5 text-[14px] font-semibold text-white">
                {running ? "Pause" : total ? "Resume" : "Start"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setTotal(0);
                  setPerPart({ 0: 0, 1: 0, 2: 0, 3: 0 });
                }}
                className="rounded-full border border-[#d3d7df] px-4 py-1.5 text-[14px] font-semibold"
              >
                Reset
              </button>
            </div>
            <ul className="mt-4 space-y-2 text-[14px]">
              {([1, 2, 3] as PartId[]).map((p) => {
                const over = perPart[p] > PART_TARGET_MIN[p] * 60;
                return (
                  <li key={p} className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: PARTS[p].color }} />
                      {PARTS[p].speaker}
                    </span>
                    <span className={`tabular-nums ${over ? "font-bold text-[#c81e4e]" : ""}`}>
                      {fmt(perPart[p])} / {fmt(PART_TARGET_MIN[p] * 60)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {next && (
            <div className="rounded-2xl bg-white p-5">
              <div className="text-[13px] text-[#5b616e]">Next slide</div>
              <div className="mt-1 text-[19px] leading-snug font-semibold">{next.title}</div>
              {next.part !== slide.part && next.part !== 0 && (
                <div className="mt-2 text-[14px] font-semibold" style={{ color: PARTS[next.part].deep }}>
                  Handover to {PARTS[next.part].speaker}
                </div>
              )}
            </div>
          )}

          <ol className="max-h-[40vh] space-y-0.5 overflow-y-auto rounded-2xl bg-white p-3 text-[14px]">
            {OUTLINE.map((s, i) => (
              <li key={s.key}>
                <button
                  type="button"
                  onClick={() => goto(i)}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1 text-left ${i === index ? "bg-[#16181d] text-white" : "hover:bg-[#f4f5f7]"}`}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: s.part === 0 ? "#16181d" : PARTS[s.part].color }} />
                  <span className="w-5 tabular-nums opacity-60">{i + 1}</span>
                  {s.title}
                </button>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </main>
  );
}
