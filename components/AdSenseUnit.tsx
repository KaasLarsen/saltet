"use client";

import { useEffect, useRef, useState } from "react";
import {
  ADSENSE_CLIENT,
  adsenseFormatReady,
  adsenseSlotFor,
  adsenseSlots,
  type AdSenseFormat,
} from "@/lib/adsense";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const FORMAT_MIN_HEIGHT: Record<AdSenseFormat, string> = {
  "in-article": "min-h-[280px]",
  "in-feed": "min-h-[140px]",
  multiplex: "min-h-[280px]",
  display: "min-h-[120px]",
};

interface AdSenseUnitProps {
  format: AdSenseFormat;
  className?: string;
}

export function AdSenseUnit({ format, className = "" }: AdSenseUnitProps) {
  const insRef = useRef<HTMLModElement>(null);
  const slot = adsenseSlotFor(format);
  const ready = adsenseFormatReady(format);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const node = insRef.current;
    if (!node) return;

    const syncStatus = () => {
      const status = node.getAttribute("data-ad-status");
      if (status === "unfilled" || status === "unfill-optimized") {
        setCollapsed(true);
      }
    };

    if (!node.getAttribute("data-adsbygoogle-status")) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // Ad blockers or a blocked script should not break the page.
        queueMicrotask(() => setCollapsed(true));
      }
    }

    const observer = new MutationObserver(syncStatus);
    observer.observe(node, {
      attributes: true,
      attributeFilter: ["data-ad-status"],
    });
    queueMicrotask(syncStatus);

    const timeout = window.setTimeout(() => {
      if (!node.getAttribute("data-ad-status")) {
        setCollapsed(true);
      }
    }, 6000);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [ready, slot, format]);

  if (!ready || !slot || collapsed) return null;

  return (
    <aside
      className={`adsense-slot my-8 w-full text-center ${className}`}
      aria-label="Annonce"
      data-adsense-format={format}
    >
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-bone/40">
        Annonce
      </p>
      <ins
        ref={insRef}
        className={`adsbygoogle block w-full ${FORMAT_MIN_HEIGHT[format]}`}
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        {...(format === "in-article"
          ? {
              "data-ad-layout": "in-article",
              "data-ad-format": "fluid",
            }
          : {})}
        {...(format === "in-feed"
          ? {
              "data-ad-format": "fluid",
              "data-ad-layout-key": adsenseSlots.inFeedLayoutKey,
            }
          : {})}
        {...(format === "multiplex" ? { "data-ad-format": "autorelaxed" } : {})}
        {...(format === "display"
          ? {
              "data-ad-format": "auto",
              "data-full-width-responsive": "true",
            }
          : {})}
      />
    </aside>
  );
}

export function AdSenseInArticle({ className }: { className?: string }) {
  return <AdSenseUnit format="in-article" className={className} />;
}

export function AdSenseInFeed({ className }: { className?: string }) {
  return <AdSenseUnit format="in-feed" className={className} />;
}

export function AdSenseMultiplex({ className }: { className?: string }) {
  return <AdSenseUnit format="multiplex" className={className} />;
}

export function AdSenseDisplay({ className }: { className?: string }) {
  return <AdSenseUnit format="display" className={className} />;
}
