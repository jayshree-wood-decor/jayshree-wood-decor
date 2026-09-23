"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { SiteImage } from "@/constants";
import { ChevronIcon, CloseIcon } from "./Icons";

type Variant = "masonry" | "profiles";

/** Image grid with a keyboard-accessible lightbox. */
export default function Gallery({
  images,
  variant = "masonry",
}: {
  images: SiteImage[];
  variant?: Variant;
}) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (d: number) =>
      setActive((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, step]);

  const current = active !== null ? images[active] : null;

  return (
    <>
      <div className={`gallery gallery--${variant}`}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            className="gallery__item"
            onClick={() => setActive(i)}
            aria-label={`View ${img.caption ?? img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes={
                variant === "profiles"
                  ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              }
              className="gallery__img"
            />
            {img.caption && <span className="gallery__caption">{img.caption}</span>}
          </button>
        ))}
      </div>

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption ?? current.alt}
          onClick={close}
        >
          <button type="button" className="lightbox__close" onClick={close} aria-label="Close">
            <CloseIcon size={26} />
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous image"
          >
            <ChevronIcon dir="left" size={28} />
          </button>
          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="90vw"
              className="lightbox__img"
            />
            <figcaption className="lightbox__caption">
              <span>{current.caption ?? current.alt}</span>
              <span className="lightbox__count">
                {(active ?? 0) + 1} / {images.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next image"
          >
            <ChevronIcon dir="right" size={28} />
          </button>
        </div>
      )}
    </>
  );
}
