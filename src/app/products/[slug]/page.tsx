import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AR_CATEGORY_KINDS,
  AR_SECTION_ID,
  MOULDING_PROFILES,
  PRODUCT_CATEGORIES,
  arModelsFor,
  getCategory,
  whatsappLink,
} from "@/constants";
import ArViewer from "@/components/ArViewer";
import Gallery from "@/components/Gallery";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/Icons";
import { CtaBand, PageHero, SectionHeading } from "@/components/Sections";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const category = getCategory(slug);
  if (!category) return {};
  return { title: category.name, description: category.summary };
}

export default async function CategoryPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const category = getCategory(slug);
  if (!category) notFound();

  const enquiry = `Hello Jayshree Wood Decor, I would like to enquire about ${category.name}.`;
  const others = PRODUCT_CATEGORIES.filter((c) => c.slug !== category.slug);
  const arKind = AR_CATEGORY_KINDS[category.slug];
  const arModels = arKind ? arModelsFor(arKind) : [];

  return (
    <>
      <PageHero
        eyebrow={category.eyebrow}
        title={category.name}
        text={category.highlight ?? category.summary}
        crumbs={[{ label: "Products", href: "/products" }, { label: category.name }]}
      />

      <section className="section section--flush-top">
        <div className={`container split ${category.video ? "split--media-right" : ""}`}>
          <div className="split__content">
            {category.intro.map((p, i) => (
              <p key={i} className={i === 0 ? "lead" : undefined}>
                {p}
              </p>
            ))}

            <div className={category.groups.length > 1 ? "two-lists" : undefined}>
              {category.groups.map((g) => (
                <div key={g.title} className="spec-group">
                  <h2 className="mini-title">{g.title}</h2>
                  <ul className="check-list">
                    {g.items.map((it) => (
                      <li key={it.name}>
                        <CheckIcon className="check-list__icon" />
                        <span>
                          {it.name}
                          {it.note && <span className="check-list__note">{it.note}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink(enquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <WhatsAppIcon size={18} /> Enquire on WhatsApp
            </a>
          </div>

          {category.video ? (
            <div className="video-frame">
              <video
                src={category.video.src}
                poster={category.video.poster}
                controls
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={category.video.caption}
              />
              <span className="video-frame__tag">{category.video.caption}</span>
            </div>
          ) : (
            <aside className="info-card">
              <span className="eyebrow eyebrow--sm">How to order</span>
              <ol className="steps">
                <li>
                  <strong>Share your requirement</strong>
                  <span>Material, grade, size and quantity — or your drawing.</span>
                </li>
                <li>
                  <strong>We suggest the right fit</strong>
                  <span>Options matched to your application and budget.</span>
                </li>
                <li>
                  <strong>Consistent supply</strong>
                  <span>Quality you can rely on, for homes and projects alike.</span>
                </li>
              </ol>
            </aside>
          )}
        </div>
      </section>

      {category.images.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <SectionHeading
              eyebrow="Gallery"
              title={category.slug === "mouldings" ? "Moulding patti in MDF" : "Our fluted panel designs"}
              text={
                category.slug === "mouldings"
                  ? "Available in wood and MDF. Have a different design? Send us your requirement."
                  : "A selection of fluted panels produced on our CNC. Tap any image to view it larger."
              }
            />
            <Gallery images={category.images} />
          </div>
        </section>
      )}

      {category.slug === "mouldings" && (
        <section className="section">
          <div className="container">
            <SectionHeading
              eyebrow="Profile Catalogue"
              title="Standard moulding profiles"
              text="Cross-section profiles we produce, listed by width × thickness. Custom profiles can be made on request."
            />
            <Gallery images={MOULDING_PROFILES} variant="profiles" />
          </div>
        </section>
      )}

      {arModels.length > 0 && (
        <section
          id={AR_SECTION_ID}
          className={`section ${arKind === "moulding" ? "section--alt" : ""}`}
        >
          <div className="container">
            <SectionHeading
              eyebrow="Try it at home"
              title="See it on your wall"
              text={
                arKind === "fluted"
                  ? "Rotate a full 8 × 4 ft fluted panel in 3D, or open it in augmented reality on your phone to see it on your own wall at real size."
                  : "Preview a 600 × 900 mm wall-moulding box in any of our standard profiles, then place it on your own wall at real size using your phone."
              }
            />
            <ArViewer
              models={arModels}
              productName={arKind === "fluted" ? "fluted panel" : "wall moulding"}
            />
          </div>
        </section>
      )}

      <section className="section section--tight">
        <div className="container">
          <h2 className="mini-title">Other product ranges</h2>
          <div className="range-list">
            {others.map((c) => (
              <Link key={c.slug} href={`/products/${c.slug}`} className="range-list__row">
                <span className="range-list__name">{c.name}</span>
                <span className="range-list__text">{c.summary}</span>
                <ArrowRightIcon className="range-list__arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand message={enquiry} />
    </>
  );
}
