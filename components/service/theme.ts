import type { Theme } from "@/lib/services/stories";

/**
 * Colour roles for each service page theme. Every pair passes WCAG AA for body text:
 * black on #FB4B00 is 6.2:1, so the orange theme uses ink text, never white body copy.
 */
export const themes: Record<
  Theme,
  { slab: string; text: string; muted: string; accent: string; line: string; chip: string; dark: boolean }
> = {
  night: {
    slab: "bg-night text-white",
    text: "text-white",
    muted: "text-night-muted",
    accent: "text-accent-2",
    line: "border-night-line",
    chip: "bg-white/8 text-white ring-1 ring-white/10",
    dark: true,
  },
  paper: {
    slab: "bg-accent-tint text-ink",
    text: "text-ink",
    muted: "text-muted",
    accent: "text-accent-deep",
    line: "border-ink/10",
    chip: "bg-white text-ink ring-1 ring-ink/8",
    dark: false,
  },
  accent: {
    slab: "bg-accent text-ink",
    text: "text-ink",
    muted: "text-ink/80",
    accent: "text-white",
    line: "border-ink/15",
    chip: "bg-ink text-white",
    dark: false,
  },
  clinic: {
    slab: "bg-surface text-ink",
    text: "text-ink",
    muted: "text-muted",
    accent: "text-accent-deep",
    line: "border-ink/10",
    chip: "bg-white text-ink ring-1 ring-ink/8",
    dark: false,
  },
};

/** Splits "plain **accent** plain" into parts; odd indices are accented. */
export const splitAccent = (line: string) => line.split("**");
