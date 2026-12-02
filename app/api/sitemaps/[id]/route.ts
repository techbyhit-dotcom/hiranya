import { NextResponse } from "next/server";
import { getSitemapChunkXml } from "@/lib/sitemapXml";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id: raw } = await context.params;
  const match = /^sitemap-(\d+)\.xml$/.exec(raw);
  if (!match) {
    return new NextResponse("Not found", { status: 404 });
  }
  const id = Number(match[1]);
  const xml = getSitemapChunkXml(id);
  if (!xml) {
    return new NextResponse("Not found", { status: 404 });
  }
  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, must-revalidate",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
