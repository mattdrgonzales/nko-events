"use client";

import { useState, type FormEvent } from "react";
import { m } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";
import { Loader2, CheckCircle2, Phone, Mail } from "lucide-react";

type FormState = "idle" | "submitting" | "success" | "error";

const serviceOptions = [
  { value: "waste-management", label: "Waste Collection & Removal" },
  { value: "field-cleanup-staffing", label: "On-Site Cleanup Staffing" },
  { value: "setup-teardown", label: "Set-Up & Tear-Down" },
  { value: "pressure-washing", label: "Pressure Washing & Interior" },
] as const;

const steps = [
  "We review your request",
  "You get an honest quote within 24 hours",
  "We confirm the job and show up",
] as const;

export function QuoteForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [selectedServices, setSelectedServices] = useState<Set<string>>(
    new Set()
  );

  function toggleService(value: string) {
    setSelectedServices((prev) => {
      const next = new Set(prev);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setServerError("");

    const fd = new FormData(e.currentTarget);
    const fieldErrors: Record<string, string> = {};

    const name = fd.get("name") as string;
    const phone = fd.get("phone") as string;
    const email = fd.get("email") as string;
    const event_address = fd.get("event_address") as string;
    const start_date = fd.get("start_date") as string;
    const end_date = fd.get("end_date") as string;
    const time_frame = fd.get("time_frame") as string;
    const message = fd.get("message") as string;

    if (!name) fieldErrors.name = "Name is required";
    if (!phone || phone.length < 10)
      fieldErrors.phone = "Valid phone number is required";
    if (!email || !email.includes("@"))
      fieldErrors.email = "Valid email is required";
    if (selectedServices.size === 0)
      fieldErrors.services = "Select at least one service";
    if (!event_address) fieldErrors.event_address = "Event address is required";
    if (!start_date) fieldErrors.start_date = "Start date is required";
    if (!end_date) fieldErrors.end_date = "End date is required";

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setFormState("submitting");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          services: Array.from(selectedServices),
          event_address,
          start_date,
          end_date,
          time_frame,
          message,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Something went wrong");
      }

      setFormState("success");
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Something went wrong"
      );
      setFormState("error");
    }
  }

  return (
    <section id="quote" className="bg-section-alt py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-3xl font-bold text-ocean md:text-4xl">
            Get a Quote in 24 Hours
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Tell us about your event and we&apos;ll send a clear, honest
            estimate — no obligations.
          </p>
        </m.div>

        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            {formState === "success" ? (
              <div
                className="flex flex-col items-center justify-center border border-border bg-card p-12 text-center"
                style={{ borderRadius: "var(--radius)" }}
              >
                <CheckCircle2 size={36} className="text-teal" />
                <p className="mt-4 font-display text-xl font-semibold">
                  Quote request received.
                </p>
                <p className="mt-2 text-sm text-muted">
                  We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Phone */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-[0.15em] text-muted"
                    >
                      Name
                    </label>
                    <Input id="name" name="name" required />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-[0.15em] text-muted"
                    >
                      Phone
                    </label>
                    <Input id="phone" name="phone" type="tel" required />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-destructive">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.15em] text-muted"
                  >
                    Email
                  </label>
                  <Input id="email" name="email" type="email" required />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Services multi-select */}
                <div>
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-muted">
                    Services Needed{" "}
                    <span className="normal-case tracking-normal text-muted/60">
                      (select all that apply)
                    </span>
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {serviceOptions.map((opt) => (
                      <label
                        key={opt.value}
                        className={`flex cursor-pointer items-center gap-3 border p-3 text-sm transition-colors ${
                          selectedServices.has(opt.value)
                            ? "border-teal bg-teal/5 text-foreground"
                            : "border-border bg-card text-muted hover:border-teal/40"
                        }`}
                        style={{ borderRadius: "var(--radius)" }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedServices.has(opt.value)}
                          onChange={() => toggleService(opt.value)}
                          className="sr-only"
                        />
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                            selectedServices.has(opt.value)
                              ? "border-teal bg-teal"
                              : "border-border"
                          }`}
                          style={{ borderRadius: "2px" }}
                        >
                          {selectedServices.has(opt.value) && (
                            <svg
                              width="10"
                              height="10"
                              viewBox="0 0 10 10"
                              fill="none"
                            >
                              <path
                                d="M2 5L4 7L8 3"
                                stroke="white"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </span>
                        {opt.label}
                      </label>
                    ))}
                  </div>
                  {errors.services && (
                    <p role="alert" className="mt-1 text-xs text-destructive">
                      {errors.services}
                    </p>
                  )}
                </div>

                {/* Event Address */}
                <div>
                  <label
                    htmlFor="event_address"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.15em] text-muted"
                  >
                    Event Address / Venue
                  </label>
                  <Input
                    id="event_address"
                    name="event_address"
                    placeholder="Venue name or street address"
                    required
                  />
                  {errors.event_address && (
                    <p role="alert" className="mt-1 text-xs text-destructive">
                      {errors.event_address}
                    </p>
                  )}
                </div>

                {/* Start + End Date */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="start_date"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-[0.15em] text-muted"
                    >
                      Start Date
                    </label>
                    <Input
                      id="start_date"
                      name="start_date"
                      type="date"
                      required
                    />
                    {errors.start_date && (
                      <p role="alert" className="mt-1 text-xs text-destructive">
                        {errors.start_date}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="end_date"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-[0.15em] text-muted"
                    >
                      End Date
                    </label>
                    <Input
                      id="end_date"
                      name="end_date"
                      type="date"
                      required
                    />
                    {errors.end_date && (
                      <p role="alert" className="mt-1 text-xs text-destructive">
                        {errors.end_date}
                      </p>
                    )}
                  </div>
                </div>

                {/* Time Frame (optional) */}
                <div>
                  <label
                    htmlFor="time_frame"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.15em] text-muted"
                  >
                    Hours Needed{" "}
                    <span className="normal-case tracking-normal text-muted/60">
                      (optional)
                    </span>
                  </label>
                  <Input
                    id="time_frame"
                    name="time_frame"
                    placeholder='e.g. "6am–2pm setup, 10pm–1am teardown"'
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.15em] text-muted"
                  >
                    Additional Details{" "}
                    <span className="normal-case tracking-normal text-muted/60">
                      (optional)
                    </span>
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your event..."
                  />
                  <p className="mt-1.5 text-xs text-muted/60">
                    Include links to your event page, venue details, expected
                    attendance, or anything that helps us scope the job.
                  </p>
                </div>

                {serverError && (
                  <p role="alert" className="text-sm text-destructive">
                    {serverError}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={formState === "submitting"}
                  className="w-full bg-cta text-cta-foreground hover:bg-cta/90 cursor-pointer sm:w-auto sm:px-12"
                >
                  {formState === "submitting" ? (
                    <>
                      <Loader2 size={16} className="mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Request a Quote"
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2">
            <div
              className="border border-border bg-card p-8"
              style={{ borderRadius: "var(--radius)" }}
            >
              <h3 className="text-lg font-semibold text-foreground">
                What happens next?
              </h3>
              <ol className="mt-4 space-y-4">
                {steps.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/10 text-xs font-semibold text-teal">
                      {i + 1}
                    </span>
                    <span className="text-sm text-muted">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 space-y-3 border-t border-border pt-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted/60">
                  Or reach us directly
                </p>
                <a
                  href={`tel:${company.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-2 text-sm text-foreground transition-colors hover:text-teal"
                >
                  <Phone size={14} />
                  {company.phone}
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-2 text-sm text-foreground transition-colors hover:text-teal"
                >
                  <Mail size={14} />
                  {company.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
