"use client";

import { useState } from "react";
import { GALLERY_TABS } from "@/constants";
import Gallery from "./Gallery";

export default function GalleryTabs() {
  const [tab, setTab] = useState<string>(GALLERY_TABS[0].id);
  const current = GALLERY_TABS.find((t) => t.id === tab) ?? GALLERY_TABS[0];

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Gallery categories">
        {GALLERY_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === tab}
            className={`tabs__btn ${t.id === tab ? "is-active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
            <span className="tabs__count">{t.images.length}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" key={current.id}>
        <Gallery
          images={[...current.images]}
          variant={current.id === "profiles" ? "profiles" : "masonry"}
        />
      </div>
    </>
  );
}
