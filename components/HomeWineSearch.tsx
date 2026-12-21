"use client";

import { useEffect, useId, useRef, useState } from "react";
import { WineSearchForm } from "@/components/WineSearchForm";

export function HomeWineSearch() {
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.scrollIntoView({ block: "nearest" });
  }, [open]);

  return (
    <div className="mt-4 w-full">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="text-sm text-bone/70 underline decoration-bone/30 underline-offset-4 transition-colors hover:text-herb hover:decoration-herb"
      >
        {open ? "Luk vin-søgning" : "Leder du efter vin til maden?"}
      </button>
      <div id={panelId} ref={panelRef} hidden={!open} className="mt-4">
        {open ? (
          <>
            <p className="mb-3 text-sm leading-relaxed text-bone/55">
              Skriv retten. Vi matcher én flaske fra hver shop og et bud hos
              PriceRunner.
            </p>
            <WineSearchForm variant="home" autoFocus />
          </>
        ) : null}
      </div>
    </div>
  );
}
