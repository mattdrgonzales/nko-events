"use client";

import Image from "next/image";
import { m } from "framer-motion";

const photos = [
  {
    src: "/images/pride-fest.jpg",
    alt: "San Diego Pride Festival crowd and stage",
  },
  {
    src: "/images/crssd-fest.jpg",
    alt: "CRSSD Festival at San Diego waterfront",
  },
  {
    src: "/images/frolic-fest.jpg",
    alt: "Outdoor vendor festival with tents and walkways",
  },
  {
    src: "/images/craigslist-event.jpg",
    alt: "Large convention hall setup with tables and equipment",
  },
] as const;

// Duplicate for seamless infinite loop
const loopPhotos = [...photos, ...photos];

export function EventGallery() {
  return (
    <section className="overflow-hidden py-16">
      <m.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted"
      >
        Events We Service Across San Diego
      </m.p>

      {/* Infinite scrolling carousel */}
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent sm:w-16" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent sm:w-16" />

        <div className="flex w-max animate-carousel gap-5">
          {loopPhotos.map((photo, i) => (
            <div
              key={`${photo.src}-${i}`}
              className="relative h-44 w-60 shrink-0 overflow-hidden sm:h-56 sm:w-80 md:h-64 md:w-96"
              style={{ borderRadius: "var(--radius)" }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="384px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
