import dynamic from "next/dynamic";

/** Code-split gallery lightbox; loads after the main page bundle. */
export const GalleryLazy = dynamic(
  () => import("./Gallery").then((mod) => mod.Gallery),
  {
    loading: () => (
      <div
        className="grid grid-cols-2 gap-3 sm:grid-cols-3"
        aria-busy="true"
        aria-label="Loading gallery"
      >
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            className="aspect-[4/3] animate-pulse rounded-xl bg-cream"
          />
        ))}
      </div>
    ),
  }
);
