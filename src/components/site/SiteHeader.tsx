import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { company } from "@/lib/site";

import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" aria-label="South Breeze home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-4 py-2 text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={company.phoneHref}
            className="hidden items-center gap-2 text-sm font-semibold text-primary lg:flex"
          >
            <Phone className="size-4 text-brand" aria-hidden="true" />
            {company.phoneDisplay}
          </a>
          <Button asChild variant="brand" size="pill">
            <Link to="/contact">Request a Quote</Link>
          </Button>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full text-primary md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open ? (
        <nav aria-label="Mobile" className="border-t border-border bg-background px-5 pt-2 pb-6 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border/60 py-4 text-lg font-semibold text-primary"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={company.phoneHref}
            className="mt-5 flex items-center gap-2 font-semibold text-primary"
          >
            <Phone className="size-4 text-brand" aria-hidden="true" />
            {company.phoneDisplay}
          </a>
          <Button asChild variant="brand" size="pill" className="mt-5 w-full">
            <Link to="/contact" onClick={() => setOpen(false)}>
              Request a Quote
            </Link>
          </Button>
        </nav>
      ) : null}
    </header>
  );
}
