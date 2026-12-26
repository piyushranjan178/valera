"use client";
import { useEffect, useRef, type ReactNode } from "react";

export function Monogram({ size = 44 }: { size?: number }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center rounded-full border border-gold-500/80"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <span
        className="font-display text-gold-300"
        style={{ fontSize: size * 0.38, letterSpacing: "0.04em" }}
      >
        LR
      </span>
      <span className="absolute -bottom-[5px] left-1/2 h-[7px] w-[7px] -translate-x-1/2 rotate-45 bg-gold-500" />
    </span>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && el.classList.add("in")),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-gold-400">
      {children}
    </p>
  );
}

export function GoldButton({
  children,
  onClick,
  href,
  variant = "solid",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const cls =
    variant === "solid"
      ? "bg-gradient-to-b from-gold-300 to-gold-500 text-forest-950 hover:brightness-110"
      : "border border-gold-500/70 text-cream-50 hover:bg-gold-500/10";
  const base = `inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.28em] transition-all duration-300 hover:-translate-y-0.5 ${cls} ${className}`;
  if (href)
    return (
      <a href={href} className={base}>
        {children}
      </a>
    );
  return (
    <button type="button" onClick={onClick} className={base}>
      {children}
    </button>
  );
}

export function LineChart({
  series,
  labels,
  height = 180,
}: {
  series: { name: string; color: string; values: number[] }[];
  labels: string[];
  height?: number;
}) {
  const w = 640;
  const h = height;
  const pad = 34;
  const all = series.flatMap((s) => s.values);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const span = max - min || 1;
  const x = (i: number, n: number) => pad + (i / (n - 1)) * (w - pad * 2);
  const y = (v: number) => h - 26 - ((v - min) / span) * (h - 56);
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img">
        {[0, 0.5, 1].map((t) => (
          <line
            key={t}
            x1={pad}
            x2={w - pad}
            y1={y(min + span * t)}
            y2={y(min + span * t)}
            stroke="#c6a15b"
            strokeOpacity="0.18"
          />
        ))}
        {series.map((s) => (
          <polyline
            key={s.name}
            fill="none"
            stroke={s.color}
            strokeWidth="2.4"
            points={s.values.map((v, i) => `${x(i, s.values.length)},${y(v)}`).join(" ")}
          />
        ))}
        {labels.map((l, i) =>
          i % Math.ceil(labels.length / 6) === 0 || i === labels.length - 1 ? (
            <text
              key={l + i}
              x={x(i, labels.length)}
              y={h - 6}
              textAnchor="middle"
              fontSize="11"
              fill="#ede2cb"
              opacity="0.75"
            >
              {l}
            </text>
          ) : null
        )}
      </svg>
      <div className="mt-1 flex flex-wrap gap-4 text-xs text-cream-200/80">
        {series.map((s) => (
          <span key={s.name} className="inline-flex items-center gap-2">
            <span className="h-[3px] w-5" style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}
