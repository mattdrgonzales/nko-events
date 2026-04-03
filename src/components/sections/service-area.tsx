"use client";

import { m } from "framer-motion";
import { serviceAreas } from "@/data/service-areas";
import { MapPin } from "lucide-react";

export function ServiceArea() {
  return (
    <section id="areas" className="bg-section-alt py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-3xl font-bold text-ocean md:text-4xl">
            Serving San Diego and Beyond
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            From downtown venues to North County festivals and Temecula wine
            country events — we cover the full San Diego region and surrounding
            areas.
          </p>
        </m.div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {serviceAreas.map((area, i) => (
            <m.div
              key={area.region}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-teal" />
                <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
                  {area.region}
                </h3>
              </div>
              <ul className="mt-3 space-y-1.5">
                {area.cities.map((city) => (
                  <li key={city} className="text-sm text-muted">
                    {city}
                  </li>
                ))}
              </ul>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
