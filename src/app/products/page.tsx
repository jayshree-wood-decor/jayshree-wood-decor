import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCT_CATEGORIES } from "@/constants";
import { ArrowRightIcon } from "@/components/Icons";
import { CategoryCard, CtaBand, PageHero } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Timber, plywood, MDF, particle board, block board, flush doors, laminates, CNC fluted panels and teak & MDF mouldings.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title={
          <>
            Everything wood, <em>under one roof</em>
          </>
        }
        text="Explore our four product verticals — from raw timber and interior boards to CNC-made panels and custom mouldings."
        crumbs={[{ label: "Products" }]}
      />

      <section className="section section--flush-top">
        <div className="container">
          <div className="cat-grid">
            {PRODUCT_CATEGORIES.map((c, i) => (
              <CategoryCard key={c.slug} category={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="catalogue">
            {PRODUCT_CATEGORIES.map((c) => (
              <div key={c.slug} className="catalogue__block" id={c.slug}>
                <div className="catalogue__head">
                  <span className="eyebrow eyebrow--sm">{c.eyebrow}</span>
                  <h2 className="catalogue__title">{c.name}</h2>
                  <Link href={`/products/${c.slug}`} className="link-arrow">
                    Details <ArrowRightIcon size={16} />
                  </Link>
                </div>
                <div className="catalogue__groups">
                  {c.groups.map((g) => (
                    <div key={g.title}>
                      {c.groups.length > 1 && <h3 className="mini-title">{g.title}</h3>}
                      <ul className="chip-list">
                        {g.items.map((it) => (
                          <li key={it.name} className="chip">
                            {it.name}
                            {it.note && <span className="chip__note">{it.note}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need a specific grade or size?"
        text="Tell us what you’re building — we’ll help you choose the right material and quantity."
      />
    </>
  );
}
