import Image from "next/image";
import Link from "next/link";
import {
  AUDIENCES,
  COMPANY,
  FLUTED_PANELS,
  MOULDING_PROFILES,
  PRODUCT_CATEGORIES,
  STATS,
  STRENGTHS,
  TIMBER_VIDEO,
  whatsappLink,
} from "@/constants";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/Icons";
import { CategoryCard, CtaBand, SectionHeading } from "@/components/Sections";

const RIBBON = PRODUCT_CATEGORIES.flatMap((c) => c.groups.flatMap((g) => g.items.map((i) => i.name)))
  .filter((name, i, all) => all.indexOf(name) === i)
  .slice(0, 18);

const HOME_FLUTED = [19, 21, 25, 18, 30, 22].map((n) => FLUTED_PANELS[n - 1]);
const HOME_PROFILES = [MOULDING_PROFILES[1], MOULDING_PROFILES[7], MOULDING_PROFILES[12]];
const mouldings = PRODUCT_CATEGORIES.find((c) => c.slug === "mouldings")!;

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="eyebrow">
              {COMPANY.experienceYears}+ years · Ahmedabad, Gujarat
            </span>
            <h1 className="hero__title">
              Wood, boards &amp; <em>crafted detail</em> — from one trusted source.
            </h1>
            <p className="hero__text">
              From timber logs and ISI-grade plywood to CNC-routed fluted panels and teak &amp; MDF
              mouldings, Jayshree Wood Decor supplies everything that goes into beautiful
              interiors.
            </p>
            <div className="hero__actions">
              <Link href="/products" className="btn btn--dark btn--lg">
                Explore Products <ArrowRightIcon />
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--lg"
              >
                <WhatsAppIcon size={19} /> WhatsApp Us
              </a>
            </div>
            <dl className="hero__stats">
              {STATS.map((s) => (
                <div key={s.label} className="hero__stat">
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero__media">
            <div className="hero__img hero__img--main">
              <Image
                src="/images/fluted/fluted-10.jpg"
                alt="CNC-routed MDF fluted wall panel"
                fill
                preload
                sizes="(max-width: 900px) 70vw, 36vw"
                className="cover-img"
              />
            </div>
            <div className="hero__img hero__img--side">
              <Image
                src="/images/mouldings/moulding-01.jpg"
                alt="MDF moulding patti, 45 × 18 mm"
                fill
                sizes="(max-width: 900px) 40vw, 18vw"
                className="cover-img"
              />
            </div>
            <div className="hero__badge">
              <span className="hero__badge-num">{COMPANY.experienceYears}+</span>
              <span className="hero__badge-label">Years of trust in wood</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product ribbon */}
      <div className="ribbon" aria-hidden>
        <div className="ribbon__track">
          {[...RIBBON, ...RIBBON].map((name, i) => (
            <span key={i} className="ribbon__item">
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-row">
            <SectionHeading
              eyebrow="What We Offer"
              title="Four verticals, one dependable partner"
              text="Raw timber to finished decorative profiles — we cover the full journey of wood in construction and interiors."
            />
            <Link href="/products" className="link-arrow section-row__link">
              View all products <ArrowRightIcon size={16} />
            </Link>
          </div>
          <div className="cat-grid">
            {PRODUCT_CATEGORIES.map((c, i) => (
              <CategoryCard key={c.slug} category={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Signature mouldings */}
      <section className="section section--alt">
        <div className="container split">
          <div className="split__content">
            <SectionHeading eyebrow="Signature Range" title={mouldings.highlight} />
            <p className="lead">
              Mouldings bring definition to walls, doors and furniture. We make moulding patti in
              natural teak and precision MDF — in standard profiles, or custom-made from your
              design.
            </p>
            <div className="two-lists">
              {mouldings.groups.map((g) => (
                <div key={g.title}>
                  <h3 className="mini-title">{g.title}</h3>
                  <ul className="dot-list">
                    {g.items.map((it) => (
                      <li key={it.name}>{it.name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link href="/products/mouldings" className="btn btn--dark">
              See Mouldings <ArrowRightIcon />
            </Link>
          </div>
          <div className="profile-stack">
            {HOME_PROFILES.map((p) => (
              <figure key={p.src} className="profile-stack__item">
                <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 900px) 90vw, 40vw" />
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CNC fluted */}
      <section className="section">
        <div className="container">
          <div className="section-row">
            <SectionHeading
              eyebrow="CNC & Custom Manufacturing"
              title="Fluted panels, cut with precision"
              text="2D and 3D CNC work for fluted panels, door and mandir designs, brackets and decorative pieces — produced to your design and size."
            />
            <Link href="/products/cnc-manufacturing" className="link-arrow section-row__link">
              Explore CNC work <ArrowRightIcon size={16} />
            </Link>
          </div>
          <div className="strip">
            {HOME_FLUTED.map((img) => (
              <Link key={img.src} href="/gallery" className="strip__item">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 60vw, (max-width: 1024px) 33vw, 17vw"
                  className="cover-img"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Timber roots + strengths */}
      <section className="section section--alt">
        <div className="container split split--media-left">
          <div className="video-frame">
            <video
              src={TIMBER_VIDEO.src}
              poster={TIMBER_VIDEO.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={TIMBER_VIDEO.caption}
            />
            <span className="video-frame__tag">Our timber stock</span>
          </div>
          <div className="split__content">
            <SectionHeading
              eyebrow="Why Jayshree"
              title="Rooted in timber. Grown into complete interior supply."
              text="Our journey began with wood logs and wholesale timber. Today we bring that same material knowledge to plywood, boards, laminates and custom manufacturing."
            />
            <div className="feature-grid">
              {STRENGTHS.map((s, i) => (
                <div key={s.title} className="feature">
                  <span className="feature__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="feature__title">{s.title}</h3>
                  <p className="feature__text">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Who We Serve"
            title="Built for the trade — and for your home"
            text="We work with professionals on projects of every size, and with homeowners who want the right material the first time."
            align="center"
          />
          <div className="aud-grid">
            {AUDIENCES.map((a) => (
              <div key={a.title} className="aud-card">
                <h3 className="aud-card__title">{a.title}</h3>
                <p className="aud-card__focus">{a.focus}</p>
              </div>
            ))}
          </div>
          <div className="center-row">
            <Link href="/who-we-serve" className="link-arrow">
              How we work with each <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
