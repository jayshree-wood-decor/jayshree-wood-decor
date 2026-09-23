import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CATEGORY_COVERS, type ProductCategory, whatsappLink } from "@/constants";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-heading__title">{title}</h2>
      {text && <p className="section-heading__text">{text}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          {crumbs && (
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              {crumbs.map((c) => (
                <span key={c.label}>
                  <span className="crumbs__sep">/</span>
                  {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
                </span>
              ))}
            </nav>
          )}
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-hero__title">{title}</h1>
          {text && <p className="page-hero__text">{text}</p>}
        </div>
      </div>
    </section>
  );
}

/** Card linking to a product category. Falls back to a typographic card if no photo exists. */
export function CategoryCard({ category, index }: { category: ProductCategory; index: number }) {
  const cover = CATEGORY_COVERS[category.slug];
  const itemNames = category.groups.flatMap((g) => g.items.map((i) => i.name));

  return (
    <Link href={`/products/${category.slug}`} className="cat-card">
      <div className={`cat-card__media ${cover ? "" : "cat-card__media--type"}`}>
        {cover ? (
          <Image
            src={cover}
            alt={category.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="cover-img"
          />
        ) : (
          <ul className="cat-card__typelist" aria-hidden>
            {itemNames.slice(0, 7).map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        )}
        <span className="cat-card__index">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="cat-card__body">
        <span className="eyebrow eyebrow--sm">{category.eyebrow}</span>
        <h3 className="cat-card__title">{category.name}</h3>
        <p className="cat-card__text">{category.summary}</p>
        <span className="link-arrow">
          Explore range <ArrowRightIcon size={16} />
        </span>
      </div>
    </Link>
  );
}

export function CtaBand({
  title = "Have a requirement? Let’s talk.",
  text = "Send us your material list, a drawing or a reference photo on WhatsApp — we’ll get back to you with options.",
  message,
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta-band">
          <div className="cta-band__grain" aria-hidden />
          <div className="cta-band__content">
            <h2 className="cta-band__title">{title}</h2>
            <p className="cta-band__text">{text}</p>
          </div>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--light btn--lg"
          >
            <WhatsAppIcon size={20} />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
