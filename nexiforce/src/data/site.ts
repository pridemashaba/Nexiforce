export const site = {
  name: "NEXIFORCE",
  tagline: "Technology. Business. Growth.",
  url: "https://www.nexiforce.co.za",
  email: "nhletelopride7@gmail.com",
  phone: "+27 66 304 8659",
  phoneHref: "tel:+27663048659",
  whatsapp: "27663048659",
  location: "South Africa",
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About Us", to: "/about" },
  { label: "Our Work", to: "/work" },
  { label: "Contact", to: "/contact" },
];

export const generalWhatsAppMessage =
  "Hello NEXIFORCE! I visited your website and would like to enquire about your digital solutions. Please assist me with more information about your services.";

export const whatsAppUrl = (message: string = generalWhatsAppMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
