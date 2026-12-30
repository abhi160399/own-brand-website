"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

// True once the first page has hydrated. The server render and the hydration render both see
// `false`, so the first visit has no curtain (and no mismatch); later client navigations do.
let hydrated = false;

/**
 * Page transition: on client-side navigation a night-coloured curtain lifts off the new page.
 * Only scaleY animates (a transform), and nothing wraps the page in a transformed element,
 * so the fixed nav and sticky sections keep working. Reduced motion skips it via MotionConfig.
 *
 * The root template only remounts when the top-level segment changes, so moving between two
 * service pages keeps this instance: the curtain is keyed on the pathname to replay there too.
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mount] = useState(() => ({ path: pathname, afterHydration: hydrated }));
  const curtain = mount.afterHydration || pathname !== mount.path;

  useEffect(() => {
    hydrated = true;
  }, []);

  return (
    <>
      {curtain && (
        <motion.div
          key={pathname}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[80] origin-top bg-night"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.08 }}
        >
          <span className="absolute bottom-10 left-1/2 size-3 -translate-x-1/2 rounded-full bg-accent" />
        </motion.div>
      )}
      {children}
    </>
  );
}
