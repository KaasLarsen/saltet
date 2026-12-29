/** Forsidens fyrværkeri. Ingen fs — må importeres fra klientkomponenter. */

const COPENHAGEN_DATE = new Intl.DateTimeFormat("en-US", {
  timeZone: "Europe/Copenhagen",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

/** Sidste dag med fyrværkeri som YYYYMMDD i Europe/Copenhagen. */
const LAST_FIREWORKS_DAY = 20270102;

function copenhagenDateNumber(date: Date): number {
  const parts = COPENHAGEN_DATE.formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((entry) => entry.type === type)?.value);
  return part("year") * 10000 + part("month") * 100 + part("day");
}

/**
 * Engangsperiode: aktiv til og med 2. januar 2027 i Europe/Copenhagen.
 * Slukket fra midnat 3. januar 2027.
 */
export function isHomeFireworksActive(now: Date = new Date()): boolean {
  return copenhagenDateNumber(now) <= LAST_FIREWORKS_DAY;
}
