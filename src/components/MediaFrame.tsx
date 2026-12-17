import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Rounded image with a soft brand-tinted frame. Images live in /public/images (made in Canva). */
export function MediaFrame({
  src,
  alt,
  className,
  priority = false,
  children,
  ratio = "3 / 2",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  children?: ReactNode;
  ratio?: string;
}) {
  return (
    <figure className={cn("relative", className)}>
      <div aria-hidden className="absolute -inset-3 -z-10 rounded-2xl bg-brand/10 md:-inset-4" />
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className="w-full rounded-xl border border-border object-cover shadow-glow-lg"
        style={{ aspectRatio: ratio }}
      />
      {children}
    </figure>
  );
}

/** Small floating stat card placed over an image. */
export function FloatingStat({ className, title, text, icon }: { className?: string; title: string; text: string; icon?: ReactNode }) {
  return (
    <div className={cn("absolute flex items-center gap-3 rounded-lg border border-border bg-white/95 px-4 py-3 shadow-glow-lg backdrop-blur", className)}>
      {icon && <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand/10 text-brand-deep">{icon}</span>}
      <span>
        <span className="block text-sm font-bold text-navy" style={{ fontFamily: "var(--font-display)" }}>{title}</span>
        <span className="block text-xs text-muted-foreground">{text}</span>
      </span>
    </div>
  );
}
