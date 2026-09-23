import type { Metadata } from "next";
import {
  COMPANY,
  CONTACT,
  mapDirectionsUrl,
  mapEmbedUrl,
  telLink,
  whatsappLink,
} from "@/constants";
import { ArrowRightIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { PageHero } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Reach ${COMPANY.name} on WhatsApp or phone. Visit us at Ghuma, Ahmedabad.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s talk <em>wood</em>
          </>
        }
        text="The quickest way to reach us is WhatsApp — send your requirement, drawings or photos and we'll respond promptly."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="section section--flush-top">
        <div className="container contact-grid">
          <div className="wa-card">
            <div className="wa-card__icon">
              <WhatsAppIcon size={34} />
            </div>
            <h2 className="wa-card__title">Chat with us on WhatsApp</h2>
            <p className="wa-card__text">
              Share your material list, sizes, quantities or a design reference. Our team will get
              back to you with options and pricing.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp btn--lg"
            >
              <WhatsAppIcon size={21} />
              WhatsApp Us
            </a>
            <span className="wa-card__number">{CONTACT.whatsappDisplay}</span>
          </div>

          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-item__icon">
                <PhoneIcon />
              </span>
              <div>
                <h3 className="contact-item__label">Call us</h3>
                {CONTACT.phones.map((p) => (
                  <a key={p} href={telLink(p)} className="contact-item__value">
                    {p}
                  </a>
                ))}
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-item__icon">
                <MailIcon />
              </span>
              <div>
                <h3 className="contact-item__label">Email</h3>
                <a href={`mailto:${CONTACT.email}`} className="contact-item__value">
                  {CONTACT.email}
                </a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-item__icon">
                <PinIcon />
              </span>
              <div>
                <h3 className="contact-item__label">Visit us</h3>
                <address className="contact-item__value contact-item__address">
                  {CONTACT.address.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow"
                >
                  Get directions <ArrowRightIcon size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container">
          <div className="map-frame">
            <iframe
              src={mapEmbedUrl}
              title={`Map showing ${COMPANY.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
