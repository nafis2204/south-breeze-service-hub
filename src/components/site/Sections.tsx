import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { WaveEdge, Waves } from "./Waves";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-brand-ink uppercase",
        className,
      )}
    >
      <span className="h-px w-8 bg-brand" aria-hidden="true" />
      {children}
    </p>
  );
}

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <Waves className="absolute -top-6 -right-20 w-[40rem] text-primary-foreground/10" />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32">
        <Eyebrow className="text-brand-soft">{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/75">{lead}</p>
      </div>
      <WaveEdge className="absolute inset-x-0 -bottom-px text-background" />
    </section>
  );
}

export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-(image:--gradient-brand) px-6 py-16 text-center text-primary-foreground shadow-(--shadow-lift) sm:px-12 sm:py-20">
        <Waves className="absolute -bottom-8 -left-16 w-[34rem] text-primary-foreground/15" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-primary-foreground/80">{text}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild variant="light" size="pill">
              <Link to="/contact">
                Request a Quote <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="ghostLight" size="pill">
              <Link to="/services">View Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
