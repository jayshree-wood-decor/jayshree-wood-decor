import Link from "next/link";
import {
  COMPANY,
  CONTACT,
  NAV_LINKS,
  PRODUCT_CATEGORIES,
  telLink,
  whatsappLink,
} from "@/constants";
import Logo from "./Logo";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <Logo />
          <p>
            {COMPANY.experienceYears}+ years of supplying timber, plywood, boards and laminates —
            and crafting custom CNC work and mouldings — for Ahmedabad&apos;s builders, designers
            and homes.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm"
          >
            <WhatsAppIcon size={17} />
            WhatsApp Us
          </a>
        </div>

        <div>
          <h3 className="footer__title">Explore</h3>
          <ul className="footer__list">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Products</h3>
          <ul className="footer__list">
            {PRODUCT_CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Get in Touch</h3>
          <ul className="footer__contact">
            {CONTACT.phones.map((p) => (
              <li key={p}>
                <PhoneIcon size={17} />
                <a href={telLink(p)}>{p}</a>
              </li>
            ))}
            <li>
              <MailIcon size={17} />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <PinIcon size={17} />
              <address>
                {CONTACT.address.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>
            © {year} {COMPANY.name}. All rights reserved.
          </span>
          <span>
            {CONTACT.address.city}, {CONTACT.address.state}
          </span>
        </div>
      </div>
    </footer>
  );
}
