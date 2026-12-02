"use client";

import dynamic from "next/dynamic";

/** Mobile FABs — client-only, after interactive. */
export const FloatingCTALazy = dynamic(
  () => import("./FloatingCTA").then((m) => m.FloatingCTA),
  { ssr: false }
);
