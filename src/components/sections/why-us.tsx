"use client";

import { m } from "framer-motion";
import { proofPoints } from "@/data/proof-points";
import {
  Clock,
  Target,
  Shield,
  ShieldCheck,
  DollarSign,
  Users,
  Sparkles,
  Handshake,
} from "lucide-react";

const iconMap = {
  Clock,
  Target,
  Shield,
  ShieldCheck,
  DollarSign,
  Users,
  Sparkles,
  Handshake,
} as const;

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-3xl font-bold text-ocean md:text-4xl">
            Why No Ka &apos;Oi?
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            The standard we set on every job site is the only one we know.
          </p>
        </m.div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {proofPoints.map((point, i) => {
            const Icon = iconMap[point.icon];
            return (
              <m.div
                key={point.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal/10">
                  <Icon size={20} className="text-teal" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {point.description}
                  </p>
                </div>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
