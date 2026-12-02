import { NextResponse } from "next/server";
import { getSitemapXml } from "@/lib/sitemapXml";

export const dynamic = "force-dynamic";

export async function GET() {
  return new NextResponse(getSitemapXml(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, must-revalidate",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
