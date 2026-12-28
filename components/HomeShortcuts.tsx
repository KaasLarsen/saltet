import Link from "next/link";
import { getHighlightedHoliday } from "@/lib/holiday-nav";
import { isJanuaryCampaignLive } from "@/lib/january-campaign";
import { getCurrentSeason } from "@/lib/season-nav";

const BASE_SHORTCUTS = [
  { href: "/opskrifter/airfryer", label: "Airfryer", hint: "Sprødt uden drama" },
  { href: "/opskrifter/stobejern", label: "Støbejern", hint: "Skorpe og varme" },
  { href: "/emner/protein", label: "Protein", hint: "Pulver, bagning, teknik" },
  { href: "/emner/keto", label: "Keto", hint: "Fedt, salt, umami" },
] as const;

const SEASON_HINTS: Record<string, string> = {
  foraar: "Det første grønne",
  sommer: "Let og grillklart",
  efteraar: "Gryder og rodfrugt",
  vinter: "Braiser og varme",
};

const HOLIDAY_HINTS: Record<string, string> = {
  jul: "Julebordet nu",
  nytaar: "Festmad til midnat",
  paaske: "Lam og påskebord",
  sommerhoejtider: "Grill og koldskål",
  halloween: "Græskar og snacks",
  mortensaften: "Andesteg den 10.",
};

export function HomeShortcuts() {
  const season = getCurrentSeason();
  const highlighted = getHighlightedHoliday();
  const activeHoliday =
    highlighted.status === "now" ? highlighted.holiday : undefined;

  const shortcuts = [
    ...BASE_SHORTCUTS,
    ...(activeHoliday
      ? [
          {
            href: `/hoejtider/${activeHoliday.slug}`,
            label: activeHoliday.name,
            hint: HOLIDAY_HINTS[activeHoliday.slug] ?? "Højtidens mad",
          },
        ]
      : []),
    ...(isJanuaryCampaignLive()
      ? [
          {
            href: "/januar",
            label: "Januar",
            hint: "Fire køkkener",
          },
        ]
      : []),
    {
      href: `/saeson/${season.slug}`,
      label: season.name,
      hint: SEASON_HINTS[season.slug] ?? "Sæsonens mad",
    },
  ];

  const columnsClass =
    shortcuts.length >= 6
      ? "md:grid-cols-6"
      : shortcuts.length === 5
        ? "md:grid-cols-5"
        : "md:grid-cols-4";

  return (
    <section
      className="google-anno-skip border-y border-bone/10 bg-ash/50"
      aria-label="Hurtige genveje"
      data-no-auto-ads="inside"
    >
      <div
        className={`mx-auto grid max-w-5xl grid-cols-2 gap-3 px-5 py-8 md:gap-4 md:px-8 md:py-10 ${columnsClass}`}
      >
        {shortcuts.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className="group animate-rise relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-bone/20 bg-iron px-4 py-5 shadow-[4px_4px_0_0_rgba(255,92,57,0.45)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-herb hover:shadow-[6px_6px_0_0_rgba(212,255,0,0.65)]"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <span className="pointer-events-none absolute -right-2 -top-3 font-serif text-6xl leading-none text-bone/[0.06] transition-colors group-hover:text-herb/15">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="relative font-serif text-xl uppercase tracking-wide text-bone transition-colors group-hover:text-herb md:text-2xl">
              {item.label}
            </span>
            <span className="relative mt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-smoke group-hover:text-bone/70">
              {item.hint} →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
