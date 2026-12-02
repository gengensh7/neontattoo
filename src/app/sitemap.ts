import type { MetadataRoute } from "next";

import { portfolioImages } from "@/entities/studio-catalog";
import { DOMAIN_URL } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${DOMAIN_URL}/`,
      images: portfolioImages.map(photo => `${DOMAIN_URL}${photo.url}`),
    },
  ];
}
