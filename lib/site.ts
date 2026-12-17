import type { Metadata } from "next";

export const site = {
  name: "Novra AI",
  url: "https://novraai.dev",
  email: "help@novraai.dev",
  hotelPath: "/hotel-reservations",
  location: "Georgia",
  bookingUrl: "https://calendly.com/novruzovvusal364/new-meeting",
} as const;

export const primaryNavigation = [
  { label: "Product", href: "/product" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalNavigation = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund Policy", href: "/refund-policy" },
] as const;

export function hotelPageMetadata(path: (typeof primaryNavigation)[number]["href"], title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | Novra AI for Hotels`, description, url: path, siteName: site.name, type: "website" },
  };
}
