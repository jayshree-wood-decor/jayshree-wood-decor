import type { Metadata } from "next";
import GalleryTabs from "@/components/GalleryTabs";
import { CtaBand, PageHero } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Fluted panels, MDF moulding patti and moulding profiles made by Jayshree Wood Decor.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Our work, <em>up close</em>
          </>
        }
        text="Fluted panels from our CNC, moulding patti in a range of sizes, and our standard profile catalogue."
        crumbs={[{ label: "Gallery" }]}
      />
      <section className="section section--flush-top">
        <div className="container">
          <GalleryTabs />
        </div>
      </section>
      <CtaBand
        title="Like a design you see?"
        text="Send us a screenshot on WhatsApp with the size you need — or share your own design."
      />
    </>
  );
}
