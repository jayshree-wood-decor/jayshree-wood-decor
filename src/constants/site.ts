/**
 * Company-wide details. Edit values here and they update across the site.
 */

export const COMPANY = {
  name: "Jayshree Wood Decor",
  shortName: "Jayshree",
  tagline: "Wood, Boards & Custom CNC Craft",
  description:
    "Jayshree Wood Decor supplies timber, plywood, MDF, laminates and custom CNC-made mouldings and fluted panels to builders, architects, interior designers and homeowners across Ahmedabad and Gujarat.",
  experienceYears: 25,
  /** Placeholder — replace with the live domain once it is registered. */
  siteUrl: "https://www.jayshreewooddecor.com",
} as const;

export const CONTACT = {
  phones: ["+91 97277 16656", "+91 63546 85412"],
  /** Digits only, with country code — used to build the WhatsApp link. */
  whatsappNumber: "919727716656",
  whatsappDisplay: "+91 97277 16656",
  whatsappMessage:
    "Hello Jayshree Wood Decor, I would like to know more about your products.",
  email: "jayshreewooddecor@gmail.com",
  address: {
    lines: [
      "Plot No. 536/K, Opp. Aadhvan Rise,",
      "Nr. Jay Goga Farm, Ghuma Gam,",
      "Ahmedabad – 380061",
    ],
    city: "Ahmedabad",
    state: "Gujarat",
    country: "India",
    mapQuery:
      "Plot No 536/K, Opp. Aadhvan Rise, Nr. Jay Goga Farm, Ghuma, Ahmedabad 380061",
  },
} as const;

export const whatsappLink = (message: string = CONTACT.whatsappMessage) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const telLink = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  CONTACT.address.mapQuery,
)}&output=embed`;

export const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CONTACT.address.mapQuery,
)}`;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const STATS = [
  { value: "25+", label: "Years in wood & interiors" },
  { value: "4", label: "Product verticals" },
  { value: "30+", label: "Fluted panel designs" },
  { value: "15+", label: "Moulding profiles" },
] as const;
