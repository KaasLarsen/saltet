import type { ReactNode } from "react";
import { PriceRunnerWidget } from "@/components/PriceRunnerWidget";
import { GrejDecisionClient } from "@/components/GrejDecisionClient";
import {
  getGrejDecision,
  type GrejDecisionId,
} from "@/lib/grej-decisions";

interface GrejDecisionProps {
  id: GrejDecisionId | string;
  className?: string;
}

/**
 * Interaktivt grej-valg: spørgsmål → anbefaling + SSR PriceRunner-widget.
 * Alle outcome-widgets renderes server-side; client viser kun det valgte.
 */
export function GrejDecision({ id, className }: GrejDecisionProps) {
  const decision = getGrejDecision(id);
  if (!decision) return null;

  const outcomeWidgets: Record<string, ReactNode> = {};
  for (const outcome of decision.outcomes) {
    outcomeWidgets[outcome.id] = (
      <PriceRunnerWidget
        key={outcome.id}
        query={outcome.query}
        label={outcome.label}
      />
    );
  }

  return (
    <GrejDecisionClient
      decision={decision}
      outcomeWidgets={outcomeWidgets}
      className={className}
    />
  );
}
