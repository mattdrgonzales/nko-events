import Image from "next/image";
import { company } from "@/data/company";
import { navItems } from "@/data/nav-items";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-white/90">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Company info */}
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="No Ka 'Oi"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full brightness-110"
              />
              <p className="font-display text-xl font-bold text-white">
                No Ka &apos;Oi
              </p>
            </div>
            <p className="mt-3 text-sm text-white/60">{company.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Licensed and insured event cleaning specialists serving San Diego
              and surrounding areas.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Quick Links
            </p>
            <ul className="mt-4 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#quote"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  Get a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Contact
            </p>
            <ul className="mt-4 space-y-1">
              <li>
                <a
                  href={`tel:${company.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-2.5 py-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Phone size={16} className="shrink-0" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-2.5 py-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Mail size={16} className="shrink-0" />
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 py-2 text-sm text-white/70">
                <MapPin size={16} className="shrink-0" />
                <span>{company.serviceArea}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/40">
          &copy; {new Date().getFullYear()} {company.name}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
