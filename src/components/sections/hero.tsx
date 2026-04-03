"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Award, Sparkles } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "Fully Insured" },
  { icon: Award, label: "Licensed in CA" },
  { icon: Sparkles, label: "Municipal & Private Events" },
] as const;

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-14">
      <div className="absolute inset-0">
        <Image
          src="/images/mustache-bash.webp"
          alt="Large outdoor festival event in San Diego"
          fill
          className="object-cover"
          priority
          quality={85}
        />
      </div>

      <div className="relative min-h-[calc(100vh-3.5rem)]">
        <div className="absolute inset-0 bg-gradient-to-r from-background from-25% via-background/70 via-40% to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 z-10 h-1 bg-teal" />

        <div className="relative z-10 flex min-h-[calc(100vh-3.5rem)] items-center">
          <div className="w-full max-w-xl px-6 py-20 sm:px-10 lg:px-16 xl:px-24">
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Image
                src="/logo.png"
                alt="No Ka 'Oi Event Cleaning Services"
                width={160}
                height={160}
                className="h-28 w-28 sm:h-36 sm:w-36 lg:h-40 lg:w-40"
                priority
              />
              <h1 className="mt-6 font-display text-3xl font-extrabold leading-snug tracking-tight text-ocean sm:text-4xl">
                San Diego&apos;s #1 Event Cleanup Service
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                We handle the mess, so you don&apos;t have to stress.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-cta text-cta-foreground hover:bg-cta/90 cursor-pointer text-base sm:w-auto"
                >
                  <a href="#quote">Get a Free Quote</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full cursor-pointer text-base sm:w-auto"
                >
                  <a href="#services">Our Services</a>
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
                {badges.map((badge) => (
                  <div
                    key={badge.label}
                    className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted"
                  >
                    <badge.icon size={14} className="text-teal" />
                    {badge.label}
                  </div>
                ))}
              </div>
            </m.div>
          </div>
        </div>
      </div>

      <div className="relative h-48 sm:h-64 lg:hidden">
        <Image
          src="/images/mustache-bash.webp"
          alt="Outdoor festival event in San Diego"
          fill
          className="object-cover object-top"
          quality={85}
        />
      </div>
    </section>
  );
}
