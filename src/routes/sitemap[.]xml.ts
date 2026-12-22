import { createFileRoute } from "@tanstack/react-router";
import { getListings } from "@/data/listings";
import { neighborhoods } from "@/data/neighborhoods";
import { sitemapXml } from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const paths = [
          "/",
          "/homes",
          "/neighborhoods",
          "/market",
          "/about",
          "/contact",
          "/book",
          "/privacy",
          "/terms",
          ...neighborhoods.map((area) => `/neighborhoods/${area.slug}`),
          ...getListings().map((listing) => `/homes/${listing.id}`),
        ];
        return new Response(sitemapXml(new URL(request.url).origin, paths), {
          headers: { "content-type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
