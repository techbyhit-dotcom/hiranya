import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = buildMetadata({
  title: `Service Areas in Karnataka | ${siteConfig.name}`,
  description:
    "Hiranya Enterprises serves Karnataka including Hosapete, Hubballi, Dharwad, Ballari, Bengaluru and Mysuru with safety nets and invisible grills.",
  path: "/states/karnataka",
});

export default function StatesIndex() {
  permanentRedirect("/states/karnataka");
}
