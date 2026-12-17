import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { LucideIcon } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Four numbered process steps joined by a line that draws left to right on scroll. */
export function StepLine({ steps }: { steps: readonly { icon: LucideIcon; title: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const show = inView || !!reduce;
  return (
    <ol ref={ref} className="relative grid gap-8 md:grid-cols-4">
      <motion.span
        aria-hidden
        className="absolute left-0 top-6 hidden h-0.5 bg-brand md:block"
        initial={reduce ? false : { width: "0%" }}
        animate={show ? { width: "100%" } : undefined}
        transition={{ duration: 1.2, ease }}
      />
      {steps.map((s, i) => (
        <motion.li
          key={s.title}
          className="relative"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.2 + i * 0.22, duration: 0.45, ease }}
        >
          <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand bg-white text-brand-deep">
            <s.icon className="h-5 w-5" />
          </span>
          <h3 className="mt-4 text-lg font-bold">{i + 1}. {s.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
