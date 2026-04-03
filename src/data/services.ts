export const services = [
  {
    slug: "waste-management",
    title: "Waste & Bin Services",
    icon: "Trash2" as const,
    description:
      "Trash, recycling, and compost bins placed, monitored, and serviced throughout your event. We haul everything out when it's over.",
  },
  {
    slug: "field-cleanup-staffing",
    title: "On-Site Cleanup Crews",
    icon: "Users" as const,
    description:
      "Our field teams work the event in real time — picking up waste, maintaining grounds, and keeping your venue clean while guests are still there.",
  },
  {
    slug: "setup-teardown",
    title: "Setup & Teardown",
    icon: "ArrowUpDown" as const,
    description:
      "Tables, chairs, staging, barriers, signage, equipment. We build it before doors open and break it down after the last guest leaves.",
  },
  {
    slug: "pressure-washing",
    title: "Deep Cleaning & Pressure Washing",
    icon: "Droplets" as const,
    description:
      "Post-event pressure washing, warehouse sweeps, and interior deep cleans. We leave the space better than we found it.",
  },
] as const;

export type Service = (typeof services)[number];
