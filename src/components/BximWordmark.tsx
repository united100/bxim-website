import { cn } from "@/lib/utils";
import logoUrl from "@/assets/bxim-logo.png?url";

interface Props {
  className?: string;
  height?: number;
  /** "card" places the logo on a white card, for dark backgrounds. */
  tone?: "default" | "card";
}

/** Official BXIM Consultancy logo (exported from the Canva master design). */
export function BximWordmark({ className, height = 44, tone = "default" }: Props) {
  const width = Math.round(height * (535 / 309));
  const img = (
    <img
      src={logoUrl}
      alt="BXIM Consultancy"
      width={width}
      height={height}
      className={cn("block select-none", tone === "default" && className)}
      style={{ height, width }}
    />
  );
  if (tone === "card") {
    return <span className={cn("inline-block rounded-lg bg-white p-3", className)}>{img}</span>;
  }
  return img;
}
