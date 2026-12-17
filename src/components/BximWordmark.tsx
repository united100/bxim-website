import { cn } from "@/lib/utils";
import logoAsset from "@/assets/bxim-consultancy-logo.webp.asset.json";

interface Props {
  className?: string;
  height?: number;
  variant?: "full" | "icon" | "wordmark";
}

export function BximWordmark({ className, height = 36, variant = "full" }: Props) {
  const width = variant === "icon" ? height : Math.round(height * 1.79);

  return (
    <img
      src={logoAsset.url}
      alt="BXIM Consultancy Private Limited"
      width={width}
      height={height}
      className={cn(
        "block h-auto select-none object-contain object-left",
        variant === "icon" && "object-cover object-left",
        className,
      )}
    />
  );
}
