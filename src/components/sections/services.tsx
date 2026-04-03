"use client";

import { m } from "framer-motion";
import { services } from "@/data/services";
import { Trash2, Droplets, ArrowUpDown, Users } from "lucide-react";

const iconMap = {
  Trash2,
  Droplets,
  ArrowUpDown,
  Users,
} as const;

export function Services() {
  return (
    <section id="services" className="bg-section-alt py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-3xl font-bold text-ocean md:text-4xl">
            What We Handle
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            From first bin drop to final sweep, NKO covers every phase of
            event cleanup.
          </p>
        </m.div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <m.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-border bg-card p-6 transition-shadow hover:shadow-sm sm:p-8"
                style={{ borderRadius: "var(--radius)" }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal/10">
                  <Icon size={20} className="text-teal" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
