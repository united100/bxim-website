import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MessageSquare, Ticket, CheckCircle2, Users } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

/** 24-hour ring: three shifts light up in turn — round-the-clock cover at one rate. */
export function CoverageClock() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const r = 92;
  const c = 2 * Math.PI * r;
  const shifts = [
    { label: "US day", from: 0, color: "#4A9BDB" },
    { label: "US evening", from: 1 / 3, color: "#2F7FC1" },
    { label: "US night", from: 2 / 3, color: "#1F2A37" },
  ];
  return (
    <figure className="mx-auto w-full max-w-[320px]">
      <svg ref={ref} viewBox="0 0 240 240" role="img" aria-label="Three shifts cover all 24 hours" className="w-full">
        <circle cx="120" cy="120" r={r} fill="none" stroke="#E1E5EA" strokeWidth="18" />
        {shifts.map((s, i) => (
          <motion.circle
            key={s.label}
            cx="120"
            cy="120"
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="18"
            strokeDasharray={`${c / 3 - 4} ${c}`}
            transform={`rotate(${-90 + s.from * 360} 120 120)`}
            initial={reduce ? false : { strokeDashoffset: c / 3 }}
            animate={inView || reduce ? { strokeDashoffset: 0 } : undefined}
            transition={{ duration: 0.7, delay: i * 0.45, ease }}
          />
        ))}
        <text x="120" y="114" textAnchor="middle" fontFamily="Quicksand" fontWeight="700" fontSize="40" fill="#1F2A37">24/7</text>
        <text x="120" y="140" textAnchor="middle" fontSize="12" fill="#5B6776">one flat rate</text>
      </svg>
      <figcaption className="mt-4 flex justify-center gap-4 text-xs text-muted-foreground">
        {shifts.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} /> {s.label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

/** Agents multiply from 1x to 5x along a 10-day line — peak scaling. */
export function PeakScaling() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const steps = [
    { day: "Day 0", mult: 1 },
    { day: "Day 3", mult: 2 },
    { day: "Day 6", mult: 3 },
    { day: "Day 10", mult: 5 },
  ];
  return (
    <div ref={ref} className="rounded-lg border border-border bg-white p-6 shadow-card" role="img" aria-label="Capacity grows from 1x to 5x within 10 days">
      <div className="flex items-end justify-between gap-3">
        {steps.map((s, i) => (
          <div key={s.day} className="flex flex-1 flex-col items-center">
            <div className="flex h-[140px] w-full flex-col-reverse items-center gap-1">
              {Array.from({ length: s.mult }).map((_, j) => (
                <motion.span
                  key={j}
                  className="flex h-6 w-full max-w-[56px] items-center justify-center rounded bg-brand/15 text-brand-deep"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={inView || reduce ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.35, delay: i * 0.35 + j * 0.08, ease }}
                >
                  <Users className="h-3.5 w-3.5" />
                </motion.span>
              ))}
            </div>
            <span className="mt-3 text-lg font-bold text-navy" style={{ fontFamily: "var(--font-display)" }}>{s.mult}×</span>
            <span className="text-xs text-muted-foreground">{s.day}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 h-1 overflow-hidden rounded bg-mist">
        <motion.div
          className="h-full bg-action"
          initial={reduce ? false : { width: "0%" }}
          animate={inView || reduce ? { width: "100%" } : undefined}
          transition={{ duration: 1.4, ease }}
        />
      </div>
    </div>
  );
}

/** Messages from every channel flow into one queue and get resolved. */
export function TicketFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const inputs = [
    { icon: Mail, label: "Email" },
    { icon: MessageSquare, label: "Live chat" },
    { icon: Ticket, label: "Tickets" },
  ];
  const show = inView || !!reduce;
  return (
    <div ref={ref} className="grid items-center gap-4 rounded-lg border border-border bg-white p-6 shadow-card sm:grid-cols-[1fr_auto_1fr_auto_1fr]" role="img" aria-label="Email, chat and tickets flow into one queue and are resolved">
      <div className="space-y-2">
        {inputs.map((x, i) => (
          <motion.div key={x.label} className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm"
            initial={reduce ? false : { opacity: 0, x: -12 }} animate={show ? { opacity: 1, x: 0 } : undefined} transition={{ delay: i * 0.12, duration: 0.4, ease }}>
            <x.icon className="h-4 w-4 text-brand-deep" /> {x.label}
          </motion.div>
        ))}
      </div>
      <Arrow show={show} delay={0.45} />
      <motion.div className="rounded-md bg-navy px-4 py-6 text-center text-sm font-semibold text-white"
        initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={show ? { opacity: 1, scale: 1 } : undefined} transition={{ delay: 0.6, duration: 0.4, ease }}>
        One BXIM queue
        <span className="mt-1 block text-xs font-normal text-slate-300">trained agents, your macros</span>
      </motion.div>
      <Arrow show={show} delay={0.85} />
      <motion.div className="flex items-center justify-center gap-2 rounded-md border border-success/30 bg-success/10 px-4 py-6 text-sm font-semibold text-success"
        initial={reduce ? false : { opacity: 0, x: 12 }} animate={show ? { opacity: 1, x: 0 } : undefined} transition={{ delay: 1, duration: 0.4, ease }}>
        <CheckCircle2 className="h-5 w-5" /> Resolved
      </motion.div>
    </div>
  );
}

function Arrow({ show, delay }: { show: boolean; delay: number }) {
  return (
    <svg viewBox="0 0 40 12" className="mx-auto hidden w-10 sm:block" aria-hidden>
      <motion.path d="M0 6 H34 M28 1 L34 6 L28 11" fill="none" stroke="#8A95A3" strokeWidth="1.5"
        initial={{ pathLength: 0 }} animate={show ? { pathLength: 1 } : undefined} transition={{ delay, duration: 0.4 }} />
    </svg>
  );
}

/** Onboarding timeline: Day 1 → Day 10, steps tick off in order. */
export function OnboardingTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const steps = [
    { day: "Day 1", title: "Kick-off and NDA", text: "Scope, SLAs, data processing agreement and access to your help desk." },
    { day: "Days 2–4", title: "Knowledge base", text: "We learn your products, policies and tone, and build macros with you." },
    { day: "Days 5–8", title: "Training and shadowing", text: "Agents practise on real tickets with your review before going solo." },
    { day: "Day 10", title: "Go live", text: "Full coverage starts, with daily reports and a weekly review call." },
  ];
  return (
    <ol ref={ref} className="relative grid gap-6 md:grid-cols-4">
      <motion.span aria-hidden className="absolute left-0 top-[18px] hidden h-0.5 bg-brand md:block"
        initial={reduce ? false : { width: "0%" }} animate={inView || reduce ? { width: "100%" } : undefined} transition={{ duration: 1.2, ease }} />
      {steps.map((s, i) => (
        <motion.li key={s.title} className="relative"
          initial={reduce ? false : { opacity: 0, y: 12 }} animate={inView || reduce ? { opacity: 1, y: 0 } : undefined} transition={{ delay: 0.2 + i * 0.25, duration: 0.45, ease }}>
          <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-brand bg-white text-sm font-bold text-brand-deep">{i + 1}</span>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-deep">{s.day}</p>
          <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}

/** Simple monthly cost estimator: agents × flat rate. */
export function CostEstimator({ rate }: { rate: number }) {
  const [agents, setAgents] = useState(3);
  const total = agents * rate;
  return (
    <div className="rounded-lg border border-border bg-white p-6">
      <label htmlFor="agents" className="flex items-baseline justify-between text-sm font-medium text-navy">
        Agents needed <span className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>{agents}</span>
      </label>
      <input id="agents" type="range" min={1} max={20} value={agents} onChange={(e) => setAgents(Number(e.target.value))} className="mt-3 w-full accent-[#2F7FC1]" />
      <div className="mt-5 flex items-baseline justify-between border-t border-border pt-4">
        <span className="text-sm text-muted-foreground">Estimated monthly cost</span>
        <span className="text-3xl font-bold text-navy" style={{ fontFamily: "var(--font-display)" }} aria-live="polite">
          ${total.toLocaleString("en-US")}
        </span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">24/7 cover included. No night, weekend or holiday premium. Final quote after the pilot.</p>
    </div>
  );
}
