import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, type CSSProperties } from "react";

import { useT } from "@/content";

import { Tilt } from "./Tilt";

const COLORS = ["var(--route-travel)", "var(--route-logistics)", "var(--route-telecom)", "var(--route-recruitment)"] as const;

/** Counts up to a published figure when it scrolls into view. The server renders the final value. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    const node = ref.current?.firstChild;
    const m = /^(\d[\d\s.,]*\d|\d)(.*)$/.exec(value);
    if (reduce || !node || !m) return;
    const digits = m[1] ?? "";
    const suffix = m[2] ?? "";
    const sep = /\D/.exec(digits)?.[0] ?? "";
    const target = Number(digits.replace(/\D/g, ""));
    const fmt = (v: number) => {
      const s = String(Math.round(v));
      return (sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : s) + suffix;
    };
    if (!inView) {
      node.nodeValue = fmt(0);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (v) => {
        node.nodeValue = fmt(v);
      },
      onComplete: () => {
        node.nodeValue = value;
      },
    });
    return () => {
      controls.stop();
      node.nodeValue = value;
    };
  }, [inView, reduce, value]);

  return <span ref={ref}>{value}</span>;
}

/** Figures published on SINAPI's current website, shown as a board of live counters. */
export function FactsBoard() {
  const t = useT();
  return (
    <div className="surface-paper rounded-xl p-3">
      <dl className="grid grid-cols-2 gap-3">
        {t.home.facts.map((f, i) => (
          <Tilt
            key={f.label}
            style={{ "--route": COLORS[i % COLORS.length] } as CSSProperties}
            className="card-glow sheen surface-recessed flex flex-col rounded-lg p-4"
          >
            <dt className="order-2 mt-3 text-sm text-muted-foreground sm:text-base">{f.label}</dt>
            <dd className="order-1 font-display text-[clamp(1.6rem,7vw,2.75rem)] leading-none tracking-tight tabular-nums lg:text-[2.5rem]">
              <CountUp value={f.value} />
              <motion.span
                aria-hidden="true"
                className="mt-3 block h-1.5 origin-left rounded-full bg-route"
                initial={{ scaleX: 0.12 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.4, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
              />
            </dd>
          </Tilt>
        ))}
      </dl>
      <p className="eyebrow px-2 pb-1 pt-3 text-muted-foreground">{t.common.source}</p>
    </div>
  );
}
