import { Suspense } from "react";
import dynamic from "next/dynamic";

function AreasServedFallback() {
  return (
    <div
      className="border-t border-charcoal/10 bg-cream/40 py-12"
      aria-hidden
    >
      <div className="container-px h-32 animate-pulse rounded-2xl bg-cream" />
    </div>
  );
}

const AreasServed = dynamic(
  () => import("./AreasServed").then((m) => m.AreasServed),
  { loading: () => <AreasServedFallback /> }
);

/** Streamed below main content for faster first paint. */
export function AreasServedSection() {
  return (
    <Suspense fallback={<AreasServedFallback />}>
      <AreasServed />
    </Suspense>
  );
}
