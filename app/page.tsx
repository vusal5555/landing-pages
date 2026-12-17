import type { Metadata } from "next";
import Portfolio from "@/components/portfolio/Portfolio";
import { consulting } from "@/data/consulting";
import { profile } from "@/data/portfolio";
import { site } from "@/lib/site";
import "@/components/portfolio/portfolio.css";

const title = `${site.name} | ${consulting.positioning}`;
const { description } = consulting;
const socialImage = { url: "/portfolio-card", width: 1200, height: 630, alt: "Novra AI — Applied AI Engineering & Consulting" };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", siteName: site.name, images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  description,
  email: profile.email,
  areaServed: consulting.markets,
  founder: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    sameAs: [profile.linkedin, profile.github, profile.youtube],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <Portfolio />
    </>
  );
}
