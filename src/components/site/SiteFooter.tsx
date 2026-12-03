import { Link } from "@tanstack/react-router";
import { Facebook, Mail, MapPin, Phone } from "lucide-react";

import { company } from "@/lib/site";

import { Logo } from "./Logo";
import { Waves } from "./Waves";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <Waves className="absolute -right-24 -bottom-10 w-[38rem] text-primary-foreground/10 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr_1.4fr]">
        <div>
          <Logo onDark />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            Dependable property maintenance and preservation for homeowners, investors, and property
            managers.
          </p>
          <a
            href={company.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-4 py-2 text-sm font-semibold transition-colors hover:bg-primary-foreground/10"
          >
            <Facebook className="size-4" aria-hidden="true" />
            Follow us on Facebook
          </a>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.2em] text-brand-soft uppercase">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/" className="hover:text-brand-soft">Home</Link></li>
            <li><Link to="/services" className="hover:text-brand-soft">Services</Link></li>
            <li><Link to="/about" className="hover:text-brand-soft">About</Link></li>
            <li><Link to="/contact" className="hover:text-brand-soft">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold tracking-[0.2em] text-brand-soft uppercase">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={company.phoneHref} className="flex items-start gap-3 hover:text-brand-soft">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand-soft" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.clientEmail}`} className="flex items-start gap-3 hover:text-brand-soft">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand-soft" aria-hidden="true" />
                <span className="min-w-0 break-words">
                  <span className="block text-xs text-primary-foreground/60">Clients</span>
                  {company.clientEmail}
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${company.vendorEmail}`} className="flex items-start gap-3 hover:text-brand-soft">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand-soft" aria-hidden="true" />
                <span className="min-w-0 break-words">
                  <span className="block text-xs text-primary-foreground/60">Vendors</span>
                  {company.vendorEmail}
                </span>
              </a>
            </li>
            <li>
              <a href={company.mapsUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-brand-soft">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-soft" aria-hidden="true" />
                <span>
                  {company.addressLines[0]}
                  <br />
                  {company.addressLines[1]}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-primary-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-primary-foreground/60 sm:px-8">
          © {new Date().getFullYear()} {company.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
