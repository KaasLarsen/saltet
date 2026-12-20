import Link from "next/link";
import { JANUARY_PATH } from "@/lib/january-campaign";

/**
 * Krydslink fra emnehubben til januar-siden.
 */
export function JanuarCampaignLink({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm leading-relaxed text-bone/60 ${className}`}>
      Januar samler sporene på én side:{" "}
      <Link
        href={JANUARY_PATH}
        className="font-bold text-herb underline decoration-herb/40 underline-offset-2 transition-colors hover:text-bone"
      >
        fire køkkener
      </Link>
      .
    </p>
  );
}
