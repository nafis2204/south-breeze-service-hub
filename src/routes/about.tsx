import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, MessagesSquare, Timer } from "lucide-react";

import heroCrew from "@/assets/hero-crew.jpg.asset.json";
import teamPlanning from "@/assets/team-planning.jpg.asset.json";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/Sections";

const description =
  "South Breeze LLC provides dependable property maintenance and preservation for property owners, investors, and managers.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | South Breeze LLC" },
      { name: "description", content: description },
      { property: "og:title", content: "About | South Breeze LLC" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: BadgeCheck,
    title: "Quality",
    text: "Skilled craftsmanship with meticulous attention to every detail.",
  },
  { icon: Timer, title: "Speed", text: "Fast scheduling, rapid turnaround, and on-time delivery." },
  {
    icon: MessagesSquare,
    title: "Communication",
    text: "Clear, responsive, and transparent at every step.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Built for reliable property care."
        lead="A property maintenance and preservation team based in Columbus, Ohio."
      />

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow>Our Mission</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-tight text-primary sm:text-5xl">
            Services you can count on.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            At South Breeze LLC, our mission is to provide property owners, investors, and managers
            with dependable maintenance and preservation services they can count on. We combine
            skilled labor with efficient coordination to keep every property secure, functional,
            and move-in ready.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            We believe in doing things right the first time, with integrity, precision, and the
            kind of hustle that gets results. Our crews are trained, equipped, and motivated to
            deliver quality on every job.
          </p>
        </div>
        <img
          src={teamPlanning.url}
          alt="South Breeze team reviewing a work plan"
          width={800}
          height={544}
          className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-(--shadow-lift)"
        />
      </section>

      <section className="bg-secondary/60">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Eyebrow>Core Values</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-tight text-primary sm:text-5xl">
            What every job comes down to.
          </h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <li key={value.title} className="rounded-[1.75rem] border border-border bg-card p-8">
                <value.icon className="size-8 text-brand" aria-hidden="true" />
                <h3 className="mt-6 font-display text-3xl text-primary">{value.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <img
          src={heroCrew.url}
          alt="Our team at work on a property"
          loading="lazy"
          width={1920}
          height={1088}
          className="mx-auto aspect-[16/9] w-full max-w-7xl rounded-[2rem] object-cover shadow-(--shadow-lift) sm:aspect-[21/9]"
        />
      </section>

      <CtaBand
        title="Need fast, professional property maintenance?"
        text="Let South Breeze handle your property needs with speed, quality, and reliability."
      />
    </>
  );
}
