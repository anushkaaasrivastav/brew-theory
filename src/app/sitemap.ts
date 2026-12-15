import type { MetadataRoute } from "next";

const siteUrl = "https://brew-theory-vert.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/services", "/events", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
