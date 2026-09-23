import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY, PRODUCT_CATEGORIES, STATS, STRENGTHS, TIMBER_VIDEO } from "@/constants";
import { ArrowRightIcon } from "@/components/Icons";
import { CtaBand, PageHero, SectionHeading } from "@/components/Sections";

export const metadata: Metadata = {
  title: "About Us",
  description: `${COMPANY.experienceYears}+ years in the wood and interior-material industry — the story of ${COMPANY.name}.`,
};

const JOURNEY = [
  {
    step: "Timber",
    title: "Where it began",
    text: "Wood logs, wholesale timber and retail wood materials — the foundation of our business and our material knowledge.",
  },
  {
    step: "Interior Materials",
    title: "Growing with the industry",
    text: "Plywood in commercial and ISI grades, MDF, particle board, block board, flush doors, flexi ply and laminates for interiors and construction.",
  },
  {
    step: "CNC Manufacturing",
    title: "From supply to making",
    text: "In-house CNC for 2D and 3D designs, fluted panels, mouldings and custom work — moving beyond cutting towards larger-scale production.",
  },
  {
    step: "Going Global",
    title: "Looking ahead",
    text: "Building relationships with international suppliers to bring imported hardwoods and teak to our customers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            A quarter century of <em>knowing wood</em>
          </>
        }
        text={`For more than ${COMPANY.experienceYears} years, ${COMPANY.name} has supplied the materials that interiors and buildings are made of — and today, we also make the details that finish them.`}
        crumbs={[{ label: "About" }]}
      />

      <section className="section">
        <div className="container split">
          <div className="split__content">
            <SectionHeading eyebrow="Our Story" title="From timber yard to complete interior partner" />
            <p className="lead">
              Our background is in the wood and timber trade — logs, wholesale wood and retail
              wood-related materials. That hands-on experience with natural material shaped how we
              work: we understand grades, applications and what a job really needs.
            </p>
            <p>
              Over the years we grew alongside the interior and construction industry, adding
              plywood, MDF, boards, flush doors and laminates to our range. With our CNC capability
              we now also design and manufacture fluted panels, door and mandir designs, brackets
              and mouldings in teak and MDF.
            </p>
            <p>
              Based in Ahmedabad, we work with builders, architects, interior designers,
              contractors, furniture manufacturers and homeowners — offering one dependable source
              for material and made-to-design woodwork.
            </p>
          </div>
          <div className="about-media">
            <div className="about-media__main">
              <Image
                src="/images/fluted/fluted-25.jpg"
                alt="Fine-pitch fluted MDF panel"
                fill
                sizes="(max-width: 900px) 60vw, 28vw"
                className="cover-img"
              />
            </div>
            <div className="about-media__video">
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
            </div>
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-band__grid">
          {STATS.map((s) => (
            <div key={s.label} className="stats-band__item">
              <span className="stats-band__value">{s.value}</span>
              <span className="stats-band__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our Journey"
            title="How we have grown"
            align="center"
          />
          <ol className="timeline">
            {JOURNEY.map((j, i) => (
              <li key={j.step} className="timeline__item">
                <span className="timeline__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="eyebrow eyebrow--sm">{j.step}</span>
                <h3 className="timeline__title">{j.title}</h3>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading eyebrow="What Sets Us Apart" title="Why customers choose us" />
          <div className="feature-grid feature-grid--4">
            {STRENGTHS.map((s, i) => (
              <div key={s.title} className="feature feature--card">
                <span className="feature__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="feature__title">{s.title}</h3>
                <p className="feature__text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our Range" title="What we do" />
          <div className="range-list">
            {PRODUCT_CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/products/${c.slug}`} className="range-list__row">
                <span className="range-list__name">{c.name}</span>
                <span className="range-list__text">{c.summary}</span>
                <ArrowRightIcon className="range-list__arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
