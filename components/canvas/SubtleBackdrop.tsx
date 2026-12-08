"use client";

import dynamic from "next/dynamic";

const LazyBackdrop = dynamic(
  () =>
    import("@/components/canvas/SubtleBackdropScene").then(
      (mod) => mod.SubtleBackdropScene
    ),
  { ssr: false }
);

export function SubtleBackdrop() {
  return <LazyBackdrop />;
}
