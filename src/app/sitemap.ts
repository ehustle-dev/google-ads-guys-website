import type { MetadataRoute } from "next";

const base = "https://googleadsguys.example.com";

const paths = [
  "/",
  "/about",
  "/reviews",
  "/contact",
  "/how-it-works",
  "/why-choose-us",
  "/get-started",
  "/google-ads",
  "/meta-ads",
  "/login",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
