"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import type {
  DecisionOutcome,
  GrejDecisionConfig,
} from "@/lib/grej-decisions";

interface GrejDecisionClientProps {
  decision: GrejDecisionConfig;
  /** Pre-rendered SSR widgets keyed by outcome id. */
  outcomeWidgets: Record<string, ReactNode>;
  className?: string;
}

export function GrejDecisionClient({
  decision,
  outcomeWidgets,
  className,
}: GrejDecisionClientProps) {
  const [stepId, setStepId] = useState(decision.startStepId);
  const [outcomeId, setOutcomeId] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([decision.startStepId]);

  const stepById = useMemo(() => {
    const map = new Map(decision.steps.map((step) => [step.id, step]));
    return map;
  }, [decision.steps]);

  const outcomeById = useMemo(() => {
    const map = new Map(decision.outcomes.map((o) => [o.id, o]));
    return map;
  }, [decision.outcomes]);

  const currentStep = stepById.get(stepId);
  const outcome: DecisionOutcome | undefined = outcomeId
    ? outcomeById.get(outcomeId)
    : undefined;

  const stepIndex = Math.max(0, history.length - 1);
  const maxSteps = useMemo(() => {
    const stepMap = new Map(decision.steps.map((s) => [s.id, s]));
    function depth(stepId: string): number {
      const step = stepMap.get(stepId);
      if (!step) return 0;
      let maxChild = 0;
      for (const choice of step.choices) {
        if (choice.nextStepId) {
          maxChild = Math.max(maxChild, depth(choice.nextStepId));
        }
      }
      return 1 + maxChild;
    }
    return depth(decision.startStepId);
  }, [decision]);
  const progressLabel = outcome
    ? "Dit valg"
    : `Spørgsmål ${stepIndex + 1} af ${maxSteps}`;

  function reset() {
    setStepId(decision.startStepId);
    setOutcomeId(null);
    setHistory([decision.startStepId]);
  }

  function pickChoice(choice: {
    nextStepId?: string;
    outcomeId?: string;
  }) {
    if (choice.outcomeId) {
      setOutcomeId(choice.outcomeId);
      return;
    }
    if (choice.nextStepId) {
      setStepId(choice.nextStepId);
      setHistory((prev) => [...prev, choice.nextStepId!]);
    }
  }

  return (
    <aside
      className={`overflow-hidden rounded-2xl border-2 border-herb/40 bg-ash/50 ${className ?? "my-10"}`}
      aria-label={decision.title}
    >
      <div className="border-b border-bone/10 bg-ash/80 px-5 py-4 sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-herb">
          {decision.title}
        </p>
        <p className="mt-1 text-sm text-bone/60">{decision.intro}</p>
        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-bone/45">
          {progressLabel}
        </p>
      </div>

      <div className="px-5 py-5 sm:px-6 sm:py-6">
        {outcome ? (
          <div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-wood">
              Anbefaling
            </p>
            <p className="font-serif text-2xl uppercase tracking-wide text-bone">
              {outcome.title}
            </p>
            <p className="mt-3 leading-relaxed text-bone/70">{outcome.summary}</p>

            <div className="my-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-herb/35 bg-herb/10 px-4 py-3">
                <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-herb">
                  Køb hvis
                </p>
                <p className="text-sm leading-relaxed text-bone/75">{outcome.buy}</p>
              </div>
              <div className="rounded-xl border-2 border-bone/20 bg-iron/40 px-4 py-3">
                <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-bone/55">
                  Lad være hvis
                </p>
                <p className="text-sm leading-relaxed text-bone/65">
                  {outcome.skip}
                </p>
              </div>
            </div>

            <div className="[&>aside]:my-0">{outcomeWidgets[outcome.id]}</div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <button
                type="button"
                onClick={reset}
                className="text-sm font-semibold text-bone/70 underline decoration-bone/25 underline-offset-2 hover:text-herb hover:decoration-herb/40"
              >
                Start forfra
              </button>
              <Link
                href={outcome.guideHref}
                className="text-sm font-semibold text-herb underline decoration-herb/40 underline-offset-2 hover:text-pool hover:decoration-pool"
              >
                {outcome.guideLabel} →
              </Link>
            </div>
          </div>
        ) : currentStep ? (
          <div>
            <p className="mb-4 font-serif text-xl uppercase tracking-wide text-bone sm:text-2xl">
              {currentStep.question}
            </p>
            <div className="grid gap-3">
              {currentStep.choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => pickChoice(choice)}
                  className="group rounded-xl border-2 border-bone/20 bg-iron/30 px-4 py-4 text-left transition-colors hover:border-herb/50 hover:bg-herb/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-herb"
                >
                  <span className="block font-semibold text-bone group-hover:text-herb">
                    {choice.label}
                  </span>
                  {choice.hint ? (
                    <span className="mt-1 block text-sm text-bone/55">
                      {choice.hint}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
            {history.length > 1 ? (
              <button
                type="button"
                onClick={reset}
                className="mt-5 text-sm font-semibold text-bone/55 underline decoration-bone/20 underline-offset-2 hover:text-bone/80"
              >
                Start forfra
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </aside>
  );
}
