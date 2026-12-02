import type { MetadataRoute } from "next";

import { DOMAIN_URL } from "@/lib/config";

import { portfolioImages } from "./(site)/components/sections/mocks/mocks";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${DOMAIN_URL}/`,
      images: portfolioImages.map(photo => `${DOMAIN_URL}${photo.url}`),
    },
  ];
}
