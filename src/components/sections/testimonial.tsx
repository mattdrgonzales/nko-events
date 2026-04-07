"use client";

import { m } from "framer-motion";
import { Quote } from "lucide-react";

const testimonial = {
  quote:
    "No Ka 'Oi has been a trusted partner supporting the SDG&E Wildfire Safety Fairs for the past eight years, consistently delivering exceptional service. Their team keeps the grounds sanitary and well maintained during all operating hours, ensuring a clean and welcoming environment for attendees. Their commitment to proper waste handling, including organics and recycling, aligns seamlessly with SDG&E's sustainability goals. I am never concerned about waste management at my events because I know their team handles it with complete professionalism and care.",
  name: "Clark-Rossi P. Beyer",
  title: "Community Affairs & Relations Senior I",
  org: "SDG&E",
} as const;

export function Testimonial() {
  return (
    <section className="bg-section-alt py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Quote size={32} className="mx-auto text-teal/30" />
          <blockquote className="mt-6 text-lg leading-relaxed text-foreground sm:text-xl">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
          <div className="mt-8">
            <p className="font-display text-base font-semibold text-ocean">
              {testimonial.name}
            </p>
            <p className="mt-1 text-sm text-muted">
              {testimonial.title}, {testimonial.org}
            </p>
          </div>
        </m.div>
      </div>
    </section>
  );
}
