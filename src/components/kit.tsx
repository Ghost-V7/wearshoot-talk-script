import React, { useId } from "react";
import { motion } from "framer-motion";
import { MousePointerClick } from "lucide-react";

/** Standard content slide: big sentence-case title, one-line point, then the demo. */
export function SlideFrame({
  title,
  lead,
  controls,
  children,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  controls?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col">
      <header className="flex items-end justify-between gap-8">
        <div className="max-w-[58rem]">
          <h2 className="type-title text-[3.4rem] text-ink">{title}</h2>
          {lead && (
            <p className="mt-3 max-w-[54rem] text-[1.45rem] leading-snug text-muted">
              {lead}
            </p>
          )}
        </div>
        {controls && <div className="shrink-0 pb-1">{controls}</div>}
      </header>
      <div className="mt-8 min-h-0 flex-1">{children}</div>
    </div>
  );
}

/** Segmented toggle with a sliding indicator. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  size = "md",
}: {
  options: { value: T; label: React.ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  size?: "sm" | "md";
}) {
  const id = useId();
  const pad = size === "sm" ? "px-3.5 py-1.5 text-[0.95rem]" : "px-5 py-2.5 text-[1.1rem]";
  return (
    <div
      role="radiogroup"
      className="inline-flex rounded-full border border-line bg-surface p-1"
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`relative rounded-full font-semibold whitespace-nowrap transition-colors ${pad} ${
              active ? "text-[var(--on-accent)]" : "text-muted hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`seg-${id}`}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full bg-accent"
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Tells the presenter (and the class) what to click. */
export function Hint({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[1.05rem] text-muted">
      <MousePointerClick className="h-[1.15rem] w-[1.15rem] shrink-0 text-accent-deep" />
      <span>{children}</span>
    </p>
  );
}

export function Points({ items, size = "md" }: { items: React.ReactNode[]; size?: "md" | "lg" }) {
  const text = size === "lg" ? "text-[1.6rem]" : "text-[1.3rem]";
  return (
    <ul className={`space-y-4 ${text} leading-snug text-ink`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-4">
          <span className="mt-[0.55em] h-[0.55rem] w-[0.55rem] shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Verdict({ kind, children }: { kind: "bad" | "good"; children?: React.ReactNode }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1 text-[1rem] font-semibold ${
        kind === "bad"
          ? "bg-dead/25 text-muted"
          : "bg-accent text-[var(--on-accent)]"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          kind === "bad" ? "bg-dead" : "bg-[var(--on-accent)]"
        }`}
      />
      {children ?? (kind === "bad" ? "Weak" : "Strong")}
    </span>
  );
}

export function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-md border border-line bg-surface ${className}`}>{children}</div>
  );
}

export function Code({ children, className = "" }: { children: string; className?: string }) {
  return (
    <pre
      className={`overflow-hidden rounded-md bg-[#101217] p-5 font-mono text-[0.95rem] leading-relaxed text-[#e4e6eb] ${className}`}
    >
      <code>{children}</code>
    </pre>
  );
}
