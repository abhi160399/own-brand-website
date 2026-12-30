export const GST = 0.18;

/** Indian digit grouping (₹1,50,000). Done by hand so server and browser always agree. */
export function inr(n: number) {
  const s = String(Math.round(n));
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return "₹" + (rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3 : last3);
}
