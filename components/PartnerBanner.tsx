import {
  getPartnerBanner,
  type PartnerBannerConfig,
} from "@/lib/partners";

interface PartnerBannerProps {
  /** Færdig banner-config (forside / programmatisk). */
  banner?: PartnerBannerConfig;
  /** Lookup i PARTNER_BANNERS — til MDX: `<PartnerBanner bannerId="betterfeast" />`. */
  bannerId?: string;
  /**
   * `page` = forside-sektion med egen padding.
   * `inline` = kompakt i MDX-brødtekst (default når bannerId bruges).
   */
  layout?: "page" | "inline";
}

export function PartnerBanner({
  banner: bannerProp,
  bannerId,
  layout,
}: PartnerBannerProps) {
  const banner = bannerProp ?? (bannerId ? getPartnerBanner(bannerId) : undefined);
  if (!banner) return null;

  const resolvedLayout =
    layout ?? (bannerId && !bannerProp ? "inline" : "page");
  const isInline = resolvedLayout === "inline";

  return (
    <section
      className={
        isInline
          ? "my-8"
          : "mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-12"
      }
    >
      <p
        className={
          isInline
            ? "mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-bone/40"
            : "mb-3 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-bone/40"
        }
      >
        Annonce
      </p>
      <a
        href={banner.href}
        target="_blank"
        rel="nofollow noopener sponsored"
        className="block overflow-hidden rounded-2xl border-2 border-bone/20 bg-ash shadow-[4px_4px_0_0_rgba(212,255,0,0.35)] transition-[border-color,box-shadow] hover:border-herb hover:shadow-[6px_6px_0_0_rgba(212,255,0,0.7)]"
      >
        {/* Tracking / lokal creative — native img (Partner-ads pixel + lokale PNG) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={banner.imgSrc}
          alt={banner.alt}
          className="mx-auto h-auto w-full max-w-full"
        />
      </a>
    </section>
  );
}
