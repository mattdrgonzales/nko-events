"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { navItems } from "@/data/nav-items";
import { company } from "@/data/company";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";

export function StickyNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-ocean/95 backdrop-blur-md shadow-sm"
          : "bg-ocean"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <Image
            src="/logo-nav.png"
            alt="No Ka 'Oi"
            width={32}
            height={32}
            className="h-8 w-8"
            priority
          />
          <span className="font-display text-lg font-bold text-white">
            No Ka &apos;Oi
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`tel:${company.phone.replace(/\D/g, "")}`}
            className="flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            <Phone size={14} />
            {company.phone}
          </a>
          <Button
            asChild
            className="bg-cta text-cta-foreground hover:bg-cta/90 cursor-pointer"
          >
            <a href="#quote">Get a Quote</a>
          </Button>
        </div>

        {/* Mobile: phone + hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <a
            href={`tel:${company.phone.replace(/\D/g, "")}`}
            className="flex h-10 w-10 items-center justify-center text-white"
            aria-label="Call us"
          >
            <Phone size={20} />
          </a>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center text-white"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-ocean px-4 pb-6 pt-2 md:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3.5 text-base font-medium text-white/70 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`tel:${company.phone.replace(/\D/g, "")}`}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 py-3.5 text-base font-medium text-white/70 transition-colors hover:text-white"
          >
            <Phone size={16} />
            {company.phone}
          </a>
          <Button
            asChild
            className="mt-3 w-full bg-cta text-cta-foreground hover:bg-cta/90 cursor-pointer"
          >
            <a href="#quote" onClick={() => setMobileOpen(false)}>
              Get a Quote
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
