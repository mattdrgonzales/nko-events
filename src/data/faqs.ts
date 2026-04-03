export const faqs = [
  {
    question: "How quickly can you respond if we need last-minute help?",
    answer:
      "We offer same-day availability for urgent requests. Call us and we'll get a crew to your site as fast as possible.",
  },
  {
    question: "What if the scope of work changes during the event?",
    answer:
      "It happens — events are unpredictable. We adjust crew size and services on the fly. Just let your NKO site lead know.",
  },
  {
    question: "Do you provide the bins, or do we need to source those?",
    answer:
      "We provide and place all trash, recycling, and compost bins. We also monitor and service them throughout the event.",
  },
  {
    question: "Will your crew be on-site during the actual event?",
    answer:
      "Yes. Our field teams work the event in real time, keeping the grounds clean while your guests enjoy themselves.",
  },
  {
    question: "How does pricing work?",
    answer:
      "We quote based on event size, duration, and services needed. No surprise charges — you get a clear number upfront.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Fully licensed, bonded, and insured. We carry the coverage required by the County and City of San Diego.",
  },
  {
    question: "Can we bundle setup, teardown, and cleanup into one contract?",
    answer:
      "Absolutely. Most of our clients do. One crew, one point of contact, one invoice — start to finish.",
  },
] as const;

export type FAQ = (typeof faqs)[number];
