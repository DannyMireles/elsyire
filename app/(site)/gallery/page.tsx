import type { Metadata } from "next";

import GalleryGrid from "@/components/GalleryGrid";
import SectionHeader from "@/components/SectionHeader";
import { listPaintings } from "@/lib/store";

export const metadata: Metadata = {
  title: "Work",
  description: "The full collection of original paintings by Elsy.",
};

export default async function GalleryPage() {
  const paintings = await listPaintings();
  const checkoutEnabled = Boolean(process.env.STRIPE_SECRET_KEY);

  return (
    <div className="shell pt-36 pb-8 md:pt-44">
      <SectionHeader
        eyebrow="The collection"
        title="Every piece, in one place"
        lede="Originals and commissions. Tap any painting to see it up close, with size, medium and availability."
      />

      <div className="mt-16 md:mt-20">
        <GalleryGrid items={paintings} priorityCount={3} checkoutEnabled={checkoutEnabled} />
      </div>
    </div>
  );
}
