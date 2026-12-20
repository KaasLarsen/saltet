import Link from "next/link";
import Image from "next/image";
import { CardCarousel, CarouselSlide } from "@/components/CardCarousel";
import { FeaturedRecipeSpotlight } from "@/components/FeaturedRecipeSpotlight";
import { GuideCard } from "@/components/GuideCard";
import { HomeShortcuts } from "@/components/HomeShortcuts";
import { PartnerBanner } from "@/components/PartnerBanner";
import { RecipeCard } from "@/components/RecipeCard";
import { SearchForm } from "@/components/SearchForm";
import { WineSearchForm } from "@/components/WineSearchForm";
import { SeasonalProduceTeaser } from "@/components/SeasonalProduceTeaser";
import { getAllGrej } from "@/lib/grej";
import { getAllGuides } from "@/lib/guides";
import { barsetBanner, oaterBanner } from "@/lib/partners";
import { getHighlightedHoliday } from "@/lib/holiday-nav";
import { getHoliday, getHolidayRecipesForHome } from "@/lib/holidays";
import {
  isJanuaryCampaignLive,
  JANUARY_DESCRIPTION,
  JANUARY_HOME_RECIPES,
  pickRecipes,
  showJanuaryTeaser,
} from "@/lib/january-campaign";
import { getFeaturedRecipes, getRecipe, toRecipeListItem } from "@/lib/recipes";
import { getCurrentSeason } from "@/lib/season-nav";
import { getSeason, getSeasonRecipesForHome } from "@/lib/seasons";

const HERO_STICKERS: Record<string, string> = {
  jul: "Julebord · Flæskesteg til risalamande",
  nytaar: "Nytår · Festmad til midnat",
  paaske: "Påskebord · Lam og sild",
  sommerhoejtider: "Sommerhøjtid · Grill og koldskål",
  halloween: "Halloween · Græskar med kant",
  mortensaften: "Mortensaften · Andesteg den 10.",
};

const HOME_VAELG_LINKS = [
  { href: "/grej/vaelg-airfryer", label: "Airfryer", hint: "Kompakt til FlexDrawer" },
  {
    href: "/grej/vaelg-stoebjernspande",
    label: "Støbejern",
    hint: "Pande, carbon eller gryde",
  },
  { href: "/grej/vaelg-gasgrill", label: "Gasgrill", hint: "Spirit, Genesis, value" },
  { href: "/grej/vaelg-plancha", label: "Plancha", hint: "Smash og streetfood" },
  {
    href: "/grej/vaelg-stegetermometer",
    label: "Stegetermometer",
    hint: "Instant-read eller leave-in",
  },
  { href: "/grej/vaelg-pizzaovn", label: "Pizzaovn", hint: "Koda, Karu, Roccbox" },
] as const;

export default function HomePage() {
  const featuredRecipes = getFeaturedRecipes(8).map(toRecipeListItem);
  const currentSeasonNav = getCurrentSeason();
  const currentSeason = getSeason(currentSeasonNav.slug);
  const seasonRecipes = getSeasonRecipesForHome(currentSeasonNav.slug, 8).map(
    toRecipeListItem
  );
  const highlighted = getHighlightedHoliday();
  const activeHoliday =
    highlighted.status === "now"
      ? getHoliday(highlighted.holiday.slug)
      : undefined;
  const holidayRecipes = activeHoliday
    ? getHolidayRecipesForHome(activeHoliday.slug, 8).map(toRecipeListItem)
    : [];
  const heroSticker = activeHoliday
    ? (HERO_STICKERS[activeHoliday.slug] ?? "Kitchen session · Airfryer til grill")
    : "Kitchen session · Airfryer til grill";
  const nextHolidayTeaser =
    activeHoliday?.slug === "jul"
      ? { href: "/hoejtider/nytaar", label: "Efter jul: Nytår" }
      : null;
  const januaryTeaser = showJanuaryTeaser()
    ? { href: "/januar", label: "Efter nytår: keto og sund mad" }
    : null;
  const januaryLive = isJanuaryCampaignLive();
  const januaryRecipes = januaryLive
    ? pickRecipes(JANUARY_HOME_RECIPES, (category, slug) => {
        const recipe = getRecipe(category, slug);
        return recipe ? toRecipeListItem(recipe) : undefined;
      })
    : [];
  const latestGuides = getAllGuides()
    .slice(0, 8)
    .map((guide) => ({
      title: guide.title,
      slug: guide.slug,
      description: guide.description,
      tags: guide.tags,
      image: guide.image,
      imageAlt: guide.imageAlt,
    }));
  const latestGrej = getAllGrej()
    .slice(0, 8)
    .map((item) => ({
      title: item.title,
      slug: item.slug,
      description: item.description,
      tags: item.tags,
      image: item.image,
      imageAlt: item.imageAlt,
    }));

  return (
    <>
      <section className="relative min-h-[88vh]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/brand/hero.jpg"
            alt="Træbord med jernpande, salt og friske krydderurter"
            fill
            className="object-cover animate-fade"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-iron via-iron/45 to-iron/20" />
          <div className="absolute inset-0 bg-[repeating-linear-gradient(-18deg,transparent,transparent_14px,rgba(212,255,0,0.055)_14px,rgba(212,255,0,0.055)_15px)]" />
        </div>

        <div className="relative mx-auto flex min-h-[88vh] max-w-3xl flex-col items-center justify-end px-5 pb-16 pt-28 text-center md:pb-24">
          <p className="animate-sticker mb-5 inline-flex rotate-[-2deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-iron shadow-[3px_3px_0_0_rgba(255,92,57,0.9)]">
            {heroSticker}
          </p>
          <h1 className="animate-rise delay-1 font-serif text-6xl uppercase leading-[0.95] tracking-wide text-bone drop-shadow-[4px_4px_0_rgba(255,92,57,0.95)] md:text-8xl md:leading-[0.92]">
            Saltet
          </h1>
          <p className="animate-rise delay-2 mx-auto mt-5 max-w-md text-base leading-relaxed text-bone/75 md:text-lg">
            Opskrifter, guides og grej med kant — sprødt, enkelt og klar til
            hverdagens session.
          </p>
          <div className="animate-rise delay-3 mt-8 w-full max-w-lg">
            <SearchForm variant="hero" />
          </div>
        </div>
      </section>

      <section
        className="border-b border-bone/10 bg-ash/40"
        aria-labelledby="vin-soeg-heading"
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-14 text-center md:px-8 md:py-16">
          <p className="mb-4 inline-flex rotate-[-1.5deg] rounded-lg border-2 border-iron bg-wood px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-bone">
            Vin til maden
          </p>
          <h2
            id="vin-soeg-heading"
            className="font-serif text-3xl uppercase tracking-wide text-bone md:text-4xl"
          >
            Hvad skal I have at spise?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-bone/55">
            Skriv retten. Vi matcher tre flasker fra DH Wines, én fra en anden
            shop og et bud hos PriceRunner.
          </p>
          <div className="mt-6 w-full max-w-lg">
            <WineSearchForm variant="home" />
          </div>
        </div>
      </section>

      <HomeShortcuts />

      {activeHoliday && holidayRecipes.length > 0 ? (
        <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
          <div className="mb-10 flex flex-col items-center gap-3 text-center">
            <p className="inline-flex rotate-[-1.5deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-iron">
              Højtid · Nu
            </p>
            <h2 className="font-serif text-3xl uppercase tracking-wide text-bone md:text-4xl">
              {activeHoliday.name} lige nu
            </h2>
            <p className="max-w-md text-sm text-bone/50">
              {activeHoliday.description}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Link
                href={`/hoejtider/${activeHoliday.slug}`}
                className="rounded-lg border-2 border-wood/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-wood transition-colors hover:bg-wood hover:text-bone"
              >
                Se {activeHoliday.headline.toLowerCase()}
              </Link>
              {nextHolidayTeaser ? (
                <Link
                  href={nextHolidayTeaser.href}
                  className="rounded-lg border-2 border-bone/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-bone/55 transition-colors hover:border-herb hover:text-herb"
                >
                  {nextHolidayTeaser.label}
                </Link>
              ) : null}
              {januaryTeaser ? (
                <Link
                  href={januaryTeaser.href}
                  className="rounded-lg border-2 border-bone/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-bone/55 transition-colors hover:border-herb hover:text-herb"
                >
                  {januaryTeaser.label}
                </Link>
              ) : null}
            </div>
          </div>
          <CardCarousel label={`${activeHoliday.name} opskrifter`}>
            {holidayRecipes.map((recipe) => (
              <CarouselSlide key={`holiday-${recipe.category}-${recipe.slug}`}>
                <RecipeCard recipe={recipe} />
              </CarouselSlide>
            ))}
          </CardCarousel>
        </section>
      ) : null}

      {januaryLive && januaryRecipes.length > 0 ? (
        <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
          <div className="mb-10 flex flex-col items-center gap-3 text-center">
            <p className="inline-flex rotate-[-1.5deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-iron">
              Januar · Nu
            </p>
            <h2 className="font-serif text-3xl uppercase tracking-wide text-bone md:text-4xl">
              Keto og sund mad
            </h2>
            <p className="max-w-md text-sm text-bone/50">{JANUARY_DESCRIPTION}</p>
            <Link
              href="/januar"
              className="rounded-lg border-2 border-wood/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-wood transition-colors hover:bg-wood hover:text-bone"
            >
              Åbn januar
            </Link>
          </div>
          <CardCarousel label="Januar opskrifter">
            {januaryRecipes.map((recipe) => (
              <CarouselSlide key={`januar-${recipe.category}-${recipe.slug}`}>
                <RecipeCard recipe={recipe} />
              </CarouselSlide>
            ))}
          </CardCarousel>
        </section>
      ) : null}

      {seasonRecipes.length > 0 && currentSeason ? (
        <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
          <div className="mb-10 flex flex-col items-center gap-3 text-center">
            <p className="inline-flex rotate-[-1.5deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-iron">
              Sæson · Nu
            </p>
            <h2 className="font-serif text-3xl uppercase tracking-wide text-bone md:text-4xl">
              {currentSeason.name} lige nu
            </h2>
            <p className="max-w-md text-sm text-bone/50">
              {currentSeason.description}
            </p>
            <Link
              href={`/saeson/${currentSeason.slug}`}
              className="rounded-lg border-2 border-wood/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-wood transition-colors hover:bg-wood hover:text-bone"
            >
              Åbn sæsonhubben
            </Link>
          </div>
          <CardCarousel label={`${currentSeason.name} opskrifter`}>
            {seasonRecipes.map((recipe) => (
              <CarouselSlide key={`${recipe.category}-${recipe.slug}`}>
                <RecipeCard recipe={recipe} />
              </CarouselSlide>
            ))}
          </CardCarousel>
        </section>
      ) : null}

      <SeasonalProduceTeaser />

      {featuredRecipes.length > 0 ? (
        <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="mb-10 flex flex-col items-center gap-3 text-center">
            <h2 className="font-serif text-3xl uppercase tracking-wide text-bone md:text-4xl">
              Ugens ret
            </h2>
            <p className="max-w-md text-sm text-bone/50">
              Én session i fokus — plus de stærkeste udvalgte lige nu.
            </p>
            <Link
              href="/opskrifter"
              className="rounded-lg border-2 border-wood/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-wood transition-colors hover:bg-wood hover:text-bone"
            >
              Se alle opskrifter
            </Link>
          </div>
          <FeaturedRecipeSpotlight recipes={featuredRecipes} />
        </section>
      ) : null}

      <PartnerBanner banner={oaterBanner} />

      <section
        className="border-y-2 border-wood/40 bg-stone"
        aria-labelledby="vaelg-grej-heading"
      >
        <div className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
          <div className="mb-10 text-center">
            <p className="mb-3 inline-flex rotate-[-1.5deg] rounded-lg border-2 border-iron bg-wood px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-bone shadow-[3px_3px_0_0_rgba(212,255,0,0.75)]">
              30 sekunder
            </p>
            <h2
              id="vaelg-grej-heading"
              className="font-serif text-3xl uppercase tracking-wide text-bone md:text-4xl"
            >
              Vælg grej på 30 sekunder
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-bone/55">
              To spørgsmål, ét konkret bud med aktuelle priser — uden
              brochure-roman først.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {HOME_VAELG_LINKS.map((item, index) => (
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
                  {item.hint}
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link
              href="/grej"
              className="text-[12px] font-bold uppercase tracking-[0.14em] text-pool transition-colors hover:text-herb"
            >
              Se alle grej-valg →
            </Link>
          </p>
        </div>
      </section>

      {latestGuides.length > 0 ? (
        <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
          <div className="mb-10 flex flex-col items-center gap-3 text-center">
            <h2 className="font-serif text-3xl uppercase tracking-wide text-bone md:text-4xl">
              Guides
            </h2>
            <p className="max-w-md text-sm text-bone/50">
              Metode, teknik og fejlfinding — før du tænder for grejet.
            </p>
            <Link
              href="/guides"
              className="rounded-lg border-2 border-wood/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-wood transition-colors hover:bg-wood hover:text-bone"
            >
              Se alle
            </Link>
          </div>
          <CardCarousel label="Guides">
            {latestGuides.map((guide) => (
              <CarouselSlide key={guide.slug}>
                <GuideCard guide={guide} />
              </CarouselSlide>
            ))}
          </CardCarousel>
        </section>
      ) : null}

      <PartnerBanner banner={barsetBanner} />

      {latestGrej.length > 0 ? (
        <section className="relative overflow-hidden border-t-2 border-herb/30 bg-iron">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            aria-hidden
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,92,57,0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-[repeating-linear-gradient(-18deg,transparent,transparent_12px,rgba(212,255,0,0.04)_12px,rgba(212,255,0,0.04)_13px)]" />
          </div>
          <div className="relative mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
            <div className="mb-10 flex flex-col items-center gap-3 text-center">
              <p className="inline-flex rounded-lg border-2 border-herb bg-iron px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-herb">
                Grej & værktøj
              </p>
              <h2 className="font-serif text-3xl uppercase tracking-wide text-bone md:text-4xl">
                Det vi tester og torturerer
              </h2>
              <p className="max-w-md text-sm text-bone/55">
                Pålægsmaskiner, knive, støbejern og airfryere — rå tests uden
                brochure-sprog.
              </p>
              <Link
                href="/grej"
                className="rounded-lg border-2 border-herb/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-herb transition-colors hover:bg-herb hover:text-iron"
              >
                Se alt grej
              </Link>
            </div>
            <CardCarousel label="Grej">
              {latestGrej.map((item) => (
                <CarouselSlide key={item.slug}>
                  <GuideCard href={`/grej/${item.slug}`} guide={item} />
                </CarouselSlide>
              ))}
            </CardCarousel>
          </div>
        </section>
      ) : null}
    </>
  );
}
