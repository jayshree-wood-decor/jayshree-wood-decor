import type { Metadata } from "next";
import { AUDIENCES, whatsappLink } from "@/constants";
import { WhatsAppIcon } from "@/components/Icons";
import { CtaBand, PageHero } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Who We Serve",
  description:
    "Builders, architects, interior designers, contractors, furniture manufacturers and homeowners — how Jayshree Wood Decor supports each.",
};

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Serve"
        title={
          <>
            Partners for <em>every kind of project</em>
          </>
        }
        text="We are not just a retail counter. We build long-term relationships with professionals and project teams — while still giving homeowners the same care and guidance."
        crumbs={[{ label: "Who We Serve" }]}
      />

      <section className="section section--flush-top">
        <div className="container">
          <div className="serve-list">
            {AUDIENCES.map((a, i) => (
              <article key={a.title} className="serve-row">
                <span className="serve-row__num">{String(i + 1).padStart(2, "0")}</span>
                <div className="serve-row__head">
                  <h2 className="serve-row__title">{a.title}</h2>
                  <p className="serve-row__focus">{a.focus}</p>
                </div>
                <p className="serve-row__text">{a.text}</p>
                <a
                  href={whatsappLink(
                    `Hello Jayshree Wood Decor, I would like to discuss a requirement (${a.title}).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="serve-row__cta"
                  aria-label={`WhatsApp us as ${a.title}`}
                >
                  <WhatsAppIcon size={18} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Working on a project?"
        text="Share your material schedule or design brief on WhatsApp and we’ll get back to you."
      />
    </>
  );
}
