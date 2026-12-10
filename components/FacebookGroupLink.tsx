import { siteConfig } from "@/lib/site-config";

type FacebookGroupLinkProps = {
  /** `icon` til header, `text` til footer-nav, `cta` til kontakt/footer-blok. */
  variant?: "icon" | "text" | "cta";
  className?: string;
  onClick?: () => void;
};

function FacebookMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M14.5 8.5V6.8c0-.9.2-1.4 1.5-1.4H17V3h-2.3C11.9 3 11 4.7 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.4l.6-2.7h-3Z" />
    </svg>
  );
}

export function FacebookGroupLink({
  variant = "text",
  className = "",
  onClick,
}: FacebookGroupLinkProps) {
  const href = siteConfig.facebookGroupUrl;
  const label = "Facebook-gruppe";

  if (variant === "icon") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} (åbner i nyt vindue)`}
        title={label}
        onClick={onClick}
        className={`relative inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-bone/25 text-bone transition-colors hover:border-herb hover:text-herb ${className}`}
      >
        <FacebookMark className="h-5 w-5" />
      </a>
    );
  }

  if (variant === "cta") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={`inline-flex items-center gap-2 font-semibold text-herb underline decoration-herb/40 underline-offset-4 transition-colors hover:decoration-herb ${className}`}
      >
        <FacebookMark className="h-4 w-4 shrink-0" />
        {label}
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone/45 transition-colors hover:bg-bone/10 hover:text-bone ${className}`}
    >
      {label}
    </a>
  );
}
