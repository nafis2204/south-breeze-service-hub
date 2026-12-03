import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Eyebrow, PageHero } from "@/components/site/Sections";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildMailto, recipientFor, type Audience } from "@/lib/contact";
import { company, services } from "@/lib/site";
import { cn } from "@/lib/utils";

const description =
  "Request a quote or contact South Breeze LLC in Columbus, Ohio. Call (380) 220-6990 or send us a message.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | South Breeze LLC" },
      { name: "description", content: description },
      { property: "og:title", content: "Contact | South Breeze LLC" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const selectClass =
  "h-12 w-full rounded-xl border border-input bg-card px-4 text-base outline-hidden focus-visible:ring-2 focus-visible:ring-ring";
const inputClass = "h-12 rounded-xl bg-card px-4 text-base md:text-base";

function ContactPage() {
  const [audience, setAudience] = useState<Audience>("client");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const isVendor = audience === "vendor";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    window.location.href = buildMailto({
      audience,
      name: field("name"),
      email: field("email"),
      phone: field("phone"),
      location: field("location"),
      service: field("service"),
      contactMethod: field("contactMethod"),
      message: field("message"),
    });
    setSentTo(recipientFor(audience));
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch."
        lead="Ready to get started? Fill out the form and our team will reach out promptly."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.35fr_1fr]">
        <form
          onSubmit={onSubmit}
          className="rounded-[2rem] border border-border bg-card p-6 shadow-(--shadow-lift) sm:p-10"
        >
          <fieldset>
            <legend className="text-sm font-semibold text-primary">I am a</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 rounded-full bg-secondary p-1.5">
              {(["client", "vendor"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={audience === option}
                  onClick={() => {
                    setAudience(option);
                    setSentTo(null);
                  }}
                  className={cn(
                    "h-11 rounded-full text-sm font-bold transition-colors",
                    audience === option
                      ? "bg-primary text-primary-foreground shadow-(--shadow-soft)"
                      : "text-primary/70 hover:text-primary",
                  )}
                >
                  {option === "client" ? "Client" : "Vendor"}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" required maxLength={100} autoComplete="name" className={inputClass} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required maxLength={255} autoComplete="email" className={inputClass} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" type="tel" maxLength={30} autoComplete="tel" className={inputClass} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">{isVendor ? "Service Area" : "Property Location"}</Label>
              <Input id="location" name="location" maxLength={200} className={inputClass} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="service">{isVendor ? "Your Trade" : "Service Needed"}</Label>
              <select id="service" name="service" defaultValue="" className={selectClass}>
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.name}>{service.name}</option>
                ))}
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactMethod">Preferred Contact Method</Label>
              <select id="contactMethod" name="contactMethod" defaultValue="" className={selectClass}>
                <option value="">Choose one</option>
                <option>Email</option>
                <option>Phone</option>
                <option>Text</option>
              </select>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                required
                maxLength={1500}
                rows={5}
                className="rounded-xl bg-card px-4 py-3 text-base md:text-base"
              />
            </div>
          </div>

          <Button type="submit" variant="brand" size="pill" className="mt-8 w-full sm:w-auto">
            Send Request <ArrowRight aria-hidden="true" />
          </Button>

          {sentTo ? (
            <p role="status" className="mt-6 rounded-xl bg-secondary p-4 text-sm leading-relaxed text-primary">
              Your email app should now be open with your message ready to send. If it did not
              open, write to us at{" "}
              <a href={`mailto:${sentTo}`} className="font-semibold underline">
                {sentTo}
              </a>
              .
            </p>
          ) : null}
        </form>

        <aside>
          <Eyebrow>Contact South Breeze</Eyebrow>
          <ul className="mt-8 space-y-4">
            <ContactItem icon={Phone} label="Phone" href={company.phoneHref}>
              {company.phoneDisplay}
            </ContactItem>
            <ContactItem icon={Mail} label="Clients" href={`mailto:${company.clientEmail}`}>
              {company.clientEmail}
            </ContactItem>
            <ContactItem icon={Mail} label="Vendors" href={`mailto:${company.vendorEmail}`}>
              {company.vendorEmail}
            </ContactItem>
            <ContactItem icon={MapPin} label="Address" href={company.mapsUrl} external>
              {company.addressLines[0]}
              <br />
              {company.addressLines[1]}
            </ContactItem>
            <ContactItem icon={Facebook} label="Facebook" href={company.facebookUrl} external>
              South Breeze on Facebook
            </ContactItem>
          </ul>
        </aside>
      </section>
    </>
  );
}

function ContactItem({
  icon: Icon,
  label,
  href,
  external = false,
  children,
}: {
  icon: typeof Phone;
  label: string;
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-brand/60"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-brand-ink">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
            {label}
          </span>
          <span className="mt-1 block font-semibold break-words text-primary">{children}</span>
        </span>
      </a>
    </li>
  );
}
