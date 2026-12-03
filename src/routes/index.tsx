import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Clock,
  HardHat,
  Headset,
  Lightbulb,
  Mail,
  Users,
  Zap,
} from "lucide-react";

import aboutCrew from "@/assets/about-crew.jpg.asset.json";
import electrician from "@/assets/electrician-work.jpg.asset.json";
import flooring from "@/assets/flooring-work.jpg.asset.json";
import heroCrew from "@/assets/hero-crew.jpg.asset.json";
import hvac from "@/assets/hvac-work.jpg.asset.json";
import painter from "@/assets/painter-work.jpg.asset.json";
import plumber from "@/assets/plumber-work.jpg.asset.json";
import teamPlanning from "@/assets/team-planning.jpg.asset.json";
import { CtaBand, Eyebrow } from "@/components/site/Sections";
import { WaveEdge, Waves } from "@/components/site/Waves";
import { Button } from "@/components/ui/button";
import { company, services } from "@/lib/site";

const description =
  "From minor repairs to full maintenance coordination, South Breeze LLC delivers quality workmanship with fast turnaround and responsive support.";

// No og:image here: hosting supplies the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "South Breeze LLC | Property Maintenance & Preservation" },
      { name: "description", content: description },
      { property: "og:title", content: "South Breeze LLC | Property Maintenance & Preservation" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const reasons = [
  { icon: Lightbulb, title: "Creative Ideas", text: "Smart solutions tailored to your property" },
  { icon: BadgeCheck, title: "High Quality", text: "Skilled workmanship with attention to detail" },
  { icon: Zap, title: "Fast Processing", text: "Quick scheduling and rapid turnaround" },
  { icon: Headset, title: "24/7 Support", text: "Responsive communication anytime" },
  { icon: Users, title: "Reliable Crews", text: "Professional teams that get the job done" },
];

const steps = [
  { title: "Tell Us What You Need", text: "Describe the work or request a quote." },
  { title: "We Schedule & Dispatch", text: "Our team coordinates and arrives on time." },
  { title: "Job Done + Confirmation", text: "Quality checked and confirmed complete." },
];

const gallery = [
  { src: electrician.url, alt: "Electrician working on a panel" },
  { src: painter.url, alt: "Painter rolling an interior wall" },
  { src: plumber.url, alt: "Plumber repairing pipes under a sink" },
  { src: flooring.url, alt: "Flooring being installed" },
  { src: hvac.url, alt: "HVAC technician servicing a unit" },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-primary-foreground">
        <img
          src={heroCrew.url}
          alt=""
          fetchPriority="high"
          width={1920}
          height={1088}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/85 to-primary/25" />
        <div className="mx-auto max-w-7xl px-5 pt-24 pb-36 sm:px-8 sm:pt-32 sm:pb-48">
          <Eyebrow className="text-brand-soft">{company.legalName}</Eyebrow>
          <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[1.03] sm:text-7xl">
            Property maintenance and preservation, <em className="text-brand-soft">handled.</em>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
            {description}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="brand" size="pill">
              <Link to="/contact">
                Request a Quote <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="ghostLight" size="pill">
              <Link to="/services">View Services</Link>
            </Button>
          </div>
          <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm font-semibold text-primary-foreground/85">
            <li className="flex items-center gap-2">
              <HardHat className="size-4 text-brand-soft" aria-hidden="true" /> {services.length}{" "}
              services, one team
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4 text-brand-soft" aria-hidden="true" /> Fast turnaround
            </li>
            <li className="flex items-center gap-2">
              <Headset className="size-4 text-brand-soft" aria-hidden="true" /> 24/7 support
            </li>
          </ul>
        </div>
        <WaveEdge className="absolute inset-x-0 -bottom-px text-background" />
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Our Services</Eyebrow>
            <h2 className="mt-5 max-w-xl font-display text-4xl leading-tight text-primary sm:text-5xl">
              Complete property maintenance under one trusted team.
            </h2>
          </div>
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 font-semibold text-brand-ink"
          >
            See everything we do
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li
              key={service.name}
              className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-(--shadow-lift)"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-secondary text-brand-ink transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-primary">{service.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {service.summary}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Photo strip */}
      <section aria-label="Our crews at work" className="px-5 sm:px-8">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
          {gallery.map((photo, i) => (
            <li
              key={photo.src}
              className={`overflow-hidden rounded-2xl ${i % 2 === 1 ? "sm:mt-10" : ""} ${i === 4 ? "max-sm:col-span-2" : ""}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                width={800}
                height={544}
                className="aspect-[4/5] size-full object-cover transition-transform duration-700 hover:scale-105 max-sm:aspect-[4/3]"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Why choose */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="relative">
          <img
            src={teamPlanning.url}
            alt="Team reviewing a work plan"
            loading="lazy"
            width={800}
            height={544}
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-(--shadow-lift)"
          />
          <Waves className="absolute -bottom-10 -left-8 -z-10 w-64 text-primary/15" />
        </div>
        <div>
          <Eyebrow>Why Choose South Breeze</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-tight text-primary sm:text-5xl">
            Work you can count on, start to finish.
          </h2>
          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-brand-ink">
                  <reason.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-primary">{reason.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {reason.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <Waves className="absolute -top-4 -right-24 w-[40rem] text-primary-foreground/10" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Eyebrow className="text-brand-soft">How It Works</Eyebrow>
          <h2 className="mt-5 max-w-xl font-display text-4xl leading-tight sm:text-5xl">
            Three steps from request to done.
          </h2>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-8"
              >
                <span className="font-display text-6xl text-brand-soft">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-primary-foreground/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow>About {company.legalName}</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-tight text-primary sm:text-5xl">
            Secure, functional, and move-in ready.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            South Breeze LLC provides dependable property maintenance and preservation services for
            homeowners, investors, and property managers. We focus on quality execution, fast
            service, and clear communication to keep properties secure, functional, and move-in
            ready.
          </p>
          <Button asChild size="pill" className="mt-9">
            <Link to="/about">
              More about us <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <img
          src={aboutCrew.url}
          alt="South Breeze team at a property site"
          loading="lazy"
          width={1024}
          height={768}
          className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-(--shadow-lift)"
        />
      </section>

      {/* Clients and vendors */}
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Eyebrow>Work With Us</Eyebrow>
          <h2 className="mt-5 max-w-xl font-display text-4xl leading-tight text-primary sm:text-5xl">
            Two ways to reach the right team.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-[1.75rem] border border-border bg-card p-8 sm:p-10">
              <Building2 className="size-8 text-brand" aria-hidden="true" />
              <h3 className="mt-6 font-display text-3xl text-primary">For clients</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Homeowners, investors, and property managers: tell us what your property needs and
                we will get back to you with a quote.
              </p>
              <a
                href={`mailto:${company.clientEmail}`}
                className="mt-7 inline-flex max-w-full items-center gap-2 font-semibold break-all text-brand-ink hover:underline"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {company.clientEmail}
              </a>
            </article>
            <article className="rounded-[1.75rem] border border-border bg-card p-8 sm:p-10">
              <HardHat className="size-8 text-brand" aria-hidden="true" />
              <h3 className="mt-6 font-display text-3xl text-primary">For vendors</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Contractors and trade professionals who want to work with South Breeze can reach
                our vendor team directly.
              </p>
              <a
                href={`mailto:${company.vendorEmail}`}
                className="mt-7 inline-flex max-w-full items-center gap-2 font-semibold break-all text-brand-ink hover:underline"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {company.vendorEmail}
              </a>
            </article>
          </div>
        </div>
      </section>

      <div className="pt-24">
        <CtaBand
          title="Need fast, professional property maintenance?"
          text="Let South Breeze handle your property needs with speed, quality, and reliability."
        />
      </div>
    </>
  );
}
