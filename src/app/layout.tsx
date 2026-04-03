import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "No Ka 'Oi Event Cleaning Services | San Diego Event Cleanup",
  description:
    "Licensed and insured event cleaning specialists serving San Diego and surrounding areas. Post-event cleanup, pressure washing, and set-up/tear-down services.",
  keywords: [
    "event cleaning San Diego",
    "post event cleanup",
    "pressure washing San Diego",
    "event setup teardown",
    "venue cleaning",
    "trash removal San Diego",
  ],
  openGraph: {
    title: "No Ka 'Oi Event Cleaning Services",
    description:
      "San Diego's event cleaning specialists. Trash removal, pressure washing, set-up and tear-down.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
