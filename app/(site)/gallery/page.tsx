import type { Metadata } from "next";

import GalleryGrid from "@/components/GalleryGrid";
import SectionHeader from "@/components/SectionHeader";
import { listPaintings } from "@/lib/store";

export const metadata: Metadata = {
  title: "Work",
  description: "First piece from the studio: Unruffled, an original acrylic painting by Elsy.",
};

export default async function GalleryPage() {
  const paintings = await listPaintings();
  const checkoutEnabled = Boolean(process.env.STRIPE_SECRET_KEY);

  return (
    <div className="shell pt-36 pb-8 md:pt-44">
      <SectionHeader
        eyebrow="First piece from the studio"
        title="Unruffled"
        lede="A great horned owl holds its post on a saguaro, entirely unbothered, while the sky behind it melts into cotton candy pink."
      />

      <div className="mt-16 md:mt-20">
        <GalleryGrid items={paintings} priorityCount={3} checkoutEnabled={checkoutEnabled} />
      </div>
    </div>
  );
}
