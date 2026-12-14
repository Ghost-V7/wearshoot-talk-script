import React from "react";
import { PARTS, type PartId } from "@/deck/config";

const ON_COLOR: Record<PartId, string> = { 0: "var(--paper)", 1: "#16181d", 2: "#ffffff", 3: "#16181d" };

/** Full-bleed chapter opener in the part's colour. */
export function Chapter({
  part,
  title,
  line,
}: {
  part: 1 | 2 | 3;
  title: string;
  line: React.ReactNode;
}) {
  const p = PARTS[part];
  return (
    <div
      className="flex h-full flex-col justify-between px-[5rem] pt-[3.5rem] pb-[5.5rem]"
      style={{ background: p.color, color: ON_COLOR[part] }}
    >
      <div className="flex items-baseline justify-between text-[1.4rem] font-semibold">
        <span>Part {part} of 3</span>
        <span>{p.speaker}</span>
      </div>
      <div>
        <p className="ml-auto max-w-[32rem] text-[1.9rem] leading-snug font-medium">{line}</p>
        <h2 className="type-chapter mt-6 text-[17rem]">{title}</h2>
      </div>
    </div>
  );
}

/** End-of-part summary with a handover to the next speaker. */
export function Recap({
  part,
  lines,
  handover,
}: {
  part: 1 | 2 | 3;
  lines: React.ReactNode[];
  handover: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col">
      <h2 className="type-title text-[3.4rem] text-ink">
        {PARTS[part].long}, in three lines
      </h2>
      <ol className="mt-10 flex-1 space-y-8">
        {lines.map((line, i) => (
          <li key={i} className="flex items-center gap-8">
            <span className="type-chapter w-[4rem] shrink-0 text-[6rem] text-accent-deep">{i + 1}</span>
            <span className="max-w-[62rem] text-[2.3rem] leading-tight font-semibold text-ink">{line}</span>
          </li>
        ))}
      </ol>
      <div className="flex items-center gap-4 border-t border-line pt-6 text-[1.35rem] text-muted">
        {handover}
      </div>
    </div>
  );
}

export function NextUp({ part, children }: { part: PartId; children: React.ReactNode }) {
  return (
    <>
      <span className="h-[1.1rem] w-[1.1rem] rounded-full" style={{ background: PARTS[part].color }} />
      <span>
        <span className="font-semibold text-ink">Next: </span>
        {children}
      </span>
    </>
  );
}

export { ON_COLOR };
