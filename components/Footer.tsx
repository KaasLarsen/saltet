import Link from "next/link";

import { ConsentSettingsButton } from "@/components/ConsentSettingsButton";
import { FacebookGroupLink } from "@/components/FacebookGroupLink";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { siteConfig } from "@/lib/site-config";

const footerLinks = [
  { href: "/fejlfinding", label: "SOS: Red min mad" },
  { href: "/guides", label: "Guides" },
  { href: "/vin", label: "Vin" },
  { href: "/grej", label: "Grej" },
  { href: "/anmeldelser", label: "Anmeldelser" },
  { href: "/favoritter", label: "Favoritter" },
  { href: "/emner", label: "Emner" },
  { href: "/raavare-indeks", label: "Råvarer" },
  { href: "/saeson", label: "Sæson" },
  { href: "/hoejtider", label: "Højtider" },
  { href: "/om", label: "Om" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/samarbejde", label: "Samarbejde" },
  { href: "/vilkaar", label: "Vilkår" },
  { href: "/cookies", label: "Cookies" },
  { href: "/privatliv", label: "Privatliv" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-bone/15 bg-iron">
      <div className="mx-auto max-w-5xl px-5 py-10 text-center md:px-8">
        <p className="font-serif text-xl uppercase tracking-wide text-herb">
          Saltet
        </p>
        <div className="mt-8">
          <NewsletterSignup />
        </div>
        <p className="mt-6 text-sm leading-relaxed text-bone/55">
          Snak mad med andre salt-nørder i vores{" "}
          <FacebookGroupLink variant="cta" />.
        </p>
        <nav
          aria-label="Sidefod"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone/45 transition-colors hover:bg-bone/10 hover:text-bone"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <ConsentSettingsButton
          wrapperClassName="mt-4"
          className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bone/45 underline decoration-bone/20 underline-offset-4 transition-colors hover:text-bone"
        />
        <p className="mt-6 text-xs text-bone/30">
          © {new Date().getFullYear()} {siteConfig.name} — salt on everything
        </p>
      </div>
    </footer>
  );
}
