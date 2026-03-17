import { baseUrl } from "lib/utils";
import { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

const STATIC_ROUTES = [
  "",
  "delivery",
  "contact",
  "help",
  "help/terms",
  "track",
  "terms",
  "all-products",
  "editor/start",
  "bulk",
  "profile/orders",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route ? `/${route}` : ""}`,
    lastModified: new Date().toISOString(),
  }));
}
