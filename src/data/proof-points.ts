export const proofPoints = [
  {
    title: "Licensed & Protected",
    description:
      "Fully licensed, bonded, and insured. Your event and your venue are covered.",
    icon: "ShieldCheck" as const,
  },
  {
    title: "Same-Day Available",
    description:
      "Plans change. Crews don't show. Call NKO — we staff up fast when you need us most.",
    icon: "Clock" as const,
  },
  {
    title: "Venue Relationships",
    description:
      "We protect your relationship with the venue by leaving it spotless. No damage deposits, no angry facility managers.",
    icon: "Handshake" as const,
  },
  {
    title: "Event Specialists",
    description:
      "This isn't a side gig. Event cleaning is all we do, and we've done it for San Diego's biggest stages.",
    icon: "Sparkles" as const,
  },
  {
    title: "Transparent Pricing",
    description:
      "Honest quotes with no hidden fees. You'll know the number before we show up.",
    icon: "DollarSign" as const,
  },
  {
    title: "Reliable Crews",
    description:
      "Trained, uniformed, on time. Our teams know the drill and don't need babysitting.",
    icon: "Users" as const,
  },
] as const;

export type ProofPoint = (typeof proofPoints)[number];
