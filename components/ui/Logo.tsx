import Image from "next/image";
import { brand } from "@/lib/content";
import { cn } from "@/lib/cn";

// Source artwork is 1561 × 274. Width/height here set the aspect ratio and the 1x/2x srcset.
const RATIO = 1561 / 274;

/**
 * The ITBIZone wordmark. `tone="light"` is the white version for dark backgrounds
 * (public/itbizone-logo-white.webp, made from the original with the orange dots kept).
 */
export function Logo({
  tone = "dark",
  height = 18,
  className,
  priority,
  decorative,
}: {
  tone?: "dark" | "light";
  height?: number;
  className?: string;
  priority?: boolean;
  /** Set when a parent already names the link, so the image isn't read twice. */
  decorative?: boolean;
}) {
  return (
    <Image
      src={tone === "light" ? "/itbizone-logo-white.webp" : "/itbizone-logo.webp"}
      alt={decorative ? "" : brand.name}
      width={Math.round(height * RATIO)}
      height={height}
      priority={priority}
      className={cn("w-auto shrink-0 select-none", className)}
      style={{ height }}
      draggable={false}
    />
  );
}
