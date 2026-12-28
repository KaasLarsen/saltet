"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  ADSENSE_CLIENT,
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

function formatAttributes(format: AdSenseFormat): Record<string, string | undefined> {
  switch (format) {
    case "in-article":
      return { "data-ad-layout": "in-article", "data-ad-format": "fluid" };
    case "in-feed":
      return {
        "data-ad-format": "fluid",
        "data-ad-layout-key": adsenseSlots.inFeedLayoutKey,
      };
    case "multiplex":
      return { "data-ad-format": "autorelaxed" };
    case "display":
      return { "data-ad-format": "auto", "data-full-width-responsive": "true" };
  }
}

interface AdSenseUnitProps {
  format: AdSenseFormat;
  className?: string;
}

function AdSenseSlot({
  format,
  slot,
  className,
}: {
  format: AdSenseFormat;
  slot: string;
  className: string;
}) {
  const insRef = useRef<HTMLModElement>(null);
  const requested = useRef(false);

  useEffect(() => {
    const node = insRef.current;
    if (!node || requested.current) return;
    requested.current = true;
    if (node.getAttribute("data-adsbygoogle-status")) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a blocked script should not break the page.
      node.setAttribute("data-ad-status", "unfilled");
    }
  }, []);

  return (
    <aside
      className={`adsense-slot google-anno-skip w-full text-center ${className}`}
      aria-label="Annonce"
      data-adsense-format={format}
      data-no-auto-ads="all"
    >
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-bone/40">
        Annonce
      </p>
      <div className={FORMAT_MIN_HEIGHT[format]}>
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={
            format === "in-article"
              ? { display: "block", textAlign: "center" }
              : { display: "block" }
          }
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slot}
          {...formatAttributes(format)}
        />
      </div>
    </aside>
  );
}

export function AdSenseUnit({ format, className = "my-8" }: AdSenseUnitProps) {
  const pathname = usePathname();
  const slot = adsenseSlotFor(format);
  if (!slot) return null;

  return (
    <AdSenseSlot
      key={pathname}
      format={format}
      slot={slot}
      className={className}
    />
  );
}

type SlotProps = { className?: string };

export function AdSenseInArticle({ className }: SlotProps) {
  return <AdSenseUnit format="in-article" className={className} />;
}

export function AdSenseInFeed({ className }: SlotProps) {
  return (
    <AdSenseUnit
      format="in-feed"
      className={className ?? "min-w-0 sm:col-span-2 lg:col-span-3"}
    />
  );
}

export function AdSenseMultiplex({ className }: SlotProps) {
  return (
    <AdSenseUnit
      format="multiplex"
      className={className ?? "mx-auto max-w-5xl px-5 py-8 md:px-8"}
    />
  );
}

export function AdSenseDisplay({ className }: SlotProps) {
  return <AdSenseUnit format="display" className={className} />;
}
