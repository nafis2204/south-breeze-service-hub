import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import electrician from "@/assets/electrician-work.jpg.asset.json";
import flooring from "@/assets/flooring-work.jpg.asset.json";
import painter from "@/assets/painter-work.jpg.asset.json";
import plumber from "@/assets/plumber-work.jpg.asset.json";
import { CtaBand, Eyebrow, PageHero } from "@/components/site/Sections";
import { serviceGroups } from "@/lib/site";

const description =
  "Handyman, HVAC, painting, doors, glass, flooring, electrical, plumbing, lighting, trash out, and landscaping from South Breeze LLC.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | South Breeze LLC" },
      { name: "description", content: description },
      { property: "og:title", content: "Services | South Breeze LLC" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const images = {
  electrician: electrician.url,
  plumber: plumber.url,
  painter: painter.url,
  flooring: flooring.url,
};

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Everything your property needs, in one place."
        lead="Comprehensive property maintenance services delivered by skilled professionals."
      />

      <div className="mx-auto max-w-7xl space-y-24 px-5 py-20 sm:px-8 sm:py-24">
        {serviceGroups.map((group, i) => (
          <section
            key={group.title}
            className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16"
          >
            <div className={`lg:sticky lg:top-28 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <Eyebrow>
                {String(i + 1).padStart(2, "0")} / {String(serviceGroups.length).padStart(2, "0")}
              </Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-tight text-primary sm:text-5xl">
                {group.title}
              </h2>
              <img
                src={images[group.image]}
                alt={group.title}
                loading={i === 0 ? "eager" : "lazy"}
                width={800}
                height={544}
                className="mt-8 aspect-[4/3] w-full rounded-[2rem] object-cover shadow-(--shadow-lift)"
              />
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {group.services.map((service) => (
                <li key={service.name} className="rounded-2xl border border-border bg-card p-7">
                  <span className="grid size-12 place-items-center rounded-xl bg-secondary text-brand-ink">
                    <service.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-primary">{service.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{service.summary}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <CtaBand
        title="Ready to get started?"
        text="Tell us about the property and the work, and we will take it from there."
      />
    </>
  );
}
