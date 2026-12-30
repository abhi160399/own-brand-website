"use client";

import type { ServiceStory } from "@/lib/services/stories";
import { StickyStage } from "./StickyStage";
import { BrowserSketch, BuildLayers } from "./visuals/WebDev";
import { MonthCalendar, PhoneFeed } from "./visuals/Social";
import { FormatMorph, PostDeck } from "./visuals/Creatives";
import { SearchClimb, TrackedPath } from "./visuals/Marketing";
import { StatusBoard } from "./visuals/Maintenance";
import { Converge, VendorMerge } from "./visuals/AllInOne";

/** Each service's hero visual. */
export function HeroVisual({ slug }: { slug: string }) {
  switch (slug) {
    case "website-development":
      return <BrowserSketch />;
    case "social-media-management":
      return <PhoneFeed />;
    case "social-media-creatives":
      return <PostDeck />;
    case "digital-marketing":
      return <SearchClimb />;
    case "website-maintenance":
      return <StatusBoard />;
    case "all-in-one":
      return <Converge />;
    default:
      return null;
  }
}

/**
 * Each service's signature scroll section. One signature technique per page; the layout
 * changes with it (copy left, copy right, or centred) so no two pages read the same.
 * Website maintenance has its own interactive section (CareSchedule) instead.
 */
export function Signature({ story }: { story: ServiceStory }) {
  const { slug, theme, features } = story;
  const common = { theme, eyebrow: features.eyebrow, title: features.title, intro: features.intro, items: features.items };
  switch (slug) {
    case "website-development":
      return <StickyStage {...common} visual={(step) => <BuildLayers step={step} />} />;
    case "social-media-management":
      return <StickyStage {...common} layout="reverse" visual={(step) => <MonthCalendar step={step} />} />;
    case "social-media-creatives":
      return <StickyStage {...common} layout="center" pace={0.7} visual={(step) => <FormatMorph step={step} />} />;
    case "digital-marketing":
      return (
        <StickyStage
          {...common}
          layout="reverse"
          pace={0.85}
          visual={(step, progress) => <TrackedPath step={step} progress={progress} />}
        />
      );
    case "all-in-one":
      return <StickyStage {...common} pace={0.9} visual={(step, progress) => <VendorMerge step={step} progress={progress} />} />;
    default:
      return null;
  }
}
