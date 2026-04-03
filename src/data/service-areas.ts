export const serviceAreas = [
  {
    region: "San Diego Metro",
    cities: [
      "Downtown San Diego",
      "Mission Valley",
      "Pacific Beach",
      "La Jolla",
      "Point Loma",
      "Chula Vista",
      "National City",
    ],
  },
  {
    region: "North County",
    cities: [
      "Oceanside",
      "Carlsbad",
      "Encinitas",
      "Del Mar",
      "Escondido",
      "Vista",
      "San Marcos",
    ],
  },
  {
    region: "East County",
    cities: ["El Cajon", "La Mesa", "Santee", "Alpine"],
  },
  {
    region: "Inland & Extended",
    cities: ["Temecula", "Murrieta", "Fallbrook", "Poway", "Ramona"],
  },
] as const;

export type ServiceArea = (typeof serviceAreas)[number];
