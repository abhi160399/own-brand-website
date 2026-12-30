import type { CompareRow } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Starter / Growth / Premium comparison, as a real <table> so search engines and AI tools
 * can read each value against its row and column. The middle (recommended) column is tinted.
 */
export function CompareTable({
  caption,
  columns,
  rows,
  firstHeader = "What you get",
}: {
  caption: string;
  columns: [string, string, string];
  rows: CompareRow[];
  firstHeader?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-[24px] border border-line bg-white shadow-soft" data-lenis-prevent>
      <table className="w-full min-w-[640px] border-collapse text-left text-small">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-ink text-white">
            <th scope="col" className="px-5 py-4 font-medium">
              {firstHeader}
            </th>
            {columns.map((c) => (
              <th key={c} scope="col" className="px-5 py-4 font-medium">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, a, b, c, strong]) => (
            <tr key={label} className="border-t border-line">
              <th scope="row" className={cn("px-5 py-3.5 align-top font-normal text-muted", strong && "font-medium text-ink")}>
                {label}
              </th>
              {[a, b, c].map((v, i) => (
                <td
                  key={i}
                  className={cn(
                    "px-5 py-3.5 align-top text-ink-soft",
                    i === 1 && "bg-accent-tint/60",
                    strong && "font-medium text-accent-deep",
                  )}
                >
                  {v === "–" ? (
                    <>
                      <span aria-hidden>–</span>
                      <span className="sr-only">Not included</span>
                    </>
                  ) : (
                    v
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
