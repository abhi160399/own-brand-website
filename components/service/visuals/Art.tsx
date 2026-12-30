import { cn } from "@/lib/cn";

/**
 * Small, code-drawn post designs in the brand palette, used wherever a page needs to show
 * "a social post" (feeds, calendars, the creatives deck). Decorative: always aria-hidden.
 * Text sizes use container query units so one design works from a thumbnail to a hero card.
 */
export function PostArt({ v, className, text }: { v: number; className?: string; text?: string }) {
  const variant = ((v % 6) + 6) % 6;
  return (
    <div aria-hidden className={cn("@container relative overflow-hidden", className)}>
      {variant === 0 && (
        <div className="absolute inset-0 flex flex-col justify-between bg-ink p-[9cqw] text-white">
          <span className="size-[9cqw] rounded-full bg-accent" />
          <span className="text-[22cqw] leading-[0.85] font-medium tracking-[-0.06em]">{text ?? "New in."}</span>
        </div>
      )}
      {variant === 1 && (
        <div className="absolute inset-0 bg-accent">
          <span className="absolute top-[14%] left-[14%] size-[46cqw] rounded-full bg-ink" />
          <span className="absolute right-[10%] bottom-[12%] text-[13cqw] leading-none font-medium tracking-[-0.05em] text-ink">
            {text ?? "Open today"}
          </span>
        </div>
      )}
      {variant === 2 && (
        <div className="absolute inset-0 bg-accent-tint">
          <span className="absolute -bottom-[20%] left-1/2 h-[80%] w-[70%] -translate-x-1/2 rounded-t-full bg-accent" />
          <span className="absolute top-[11%] left-[11%] text-[14cqw] leading-[0.95] font-medium tracking-[-0.05em] text-ink">
            {text ?? "Weekend menu"}
          </span>
        </div>
      )}
      {variant === 3 && (
        <div className="absolute inset-0 bg-night">
          <span className="absolute inset-y-0 left-[58%] w-[24%] -skew-x-12 bg-accent" />
          <span className="absolute bottom-[10%] left-[10%] rounded-pill bg-white px-[5cqw] py-[2cqw] text-[8cqw] font-medium text-ink">
            {text ?? "Live 6 pm"}
          </span>
        </div>
      )}
      {variant === 4 && (
        <div className="absolute inset-0 grid grid-cols-2 gap-[4cqw] bg-white p-[8cqw]">
          <span className="rounded-[6cqw] bg-accent" />
          <span className="rounded-[6cqw] bg-ink" />
          <span className="rounded-[6cqw] bg-accent-tint" />
          <span className="grid place-items-center rounded-[6cqw] bg-accent-2 text-[12cqw] font-medium text-ink">{text ?? "5"}</span>
        </div>
      )}
      {variant === 5 && (
        <div className="absolute inset-0 bg-accent-2">
          <span className="absolute top-[16%] left-1/2 size-[34cqw] -translate-x-1/2 rounded-full bg-white" />
          <span className="absolute inset-x-0 bottom-0 h-[38%] bg-ink" />
          <span className="absolute bottom-[11%] left-[10%] text-[11cqw] leading-none font-medium tracking-[-0.04em] text-white">
            {text ?? "Shop the look"}
          </span>
        </div>
      )}
    </div>
  );
}
