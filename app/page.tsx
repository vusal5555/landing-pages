import type { Metadata } from "next";
import Portfolio from "@/components/portfolio/Portfolio";
import { profile } from "@/data/portfolio";
import "@/components/portfolio/portfolio.css";

const title = "Vusal Novruzov | AI & Full-Stack Engineer";
const description = "Explore AI agents, retrieval-augmented generation, business automation, and full-stack applications by Vusal Novruzov. Try interactive demonstrations and see how the systems work.";
const socialImage = { url: "/portfolio-card", width: 1200, height: 630, alt: "Vusal Novruzov — AI & Full-Stack Engineer" };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", siteName: "Novra AI", images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function Home() {
  return <Portfolio />;
}
