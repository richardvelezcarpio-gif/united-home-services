import { publicServices } from "./data/publicServices.js";

export const origin = "https://www.unitedhomeservicesny.com";
const name = "United Home Services";
const socialImage = origin + "/social-card.jpg";
const businessId = origin + "/#business";
const websiteId = origin + "/#website";

const pages = {
  "/": {
    label: "Home",
    title: ["New York Real Estate & Home Guidance", "Orientación inmobiliaria en Nueva York"],
    description: ["Brooklyn-based support for home buyers, sellers and owners in New York. Explore property, mortgage, credit and document guidance.", "Apoyo desde Brooklyn para compradores, vendedores y propietarios en Nueva York. Explore orientación sobre propiedades, hipotecas, crédito y documentos."],
  },
  "/services": {
    label: "Services",
    title: ["Real Estate & Housing Services in NY", "Servicios inmobiliarios y del hogar en NY"],
    description: ["Explore New York guidance for buying and selling homes, mortgages, foreclosure, documents, investment properties and credit.", "Explore orientación en Nueva York sobre compra y venta, hipotecas, ejecuciones hipotecarias, documentos, inversión y crédito."],
  },
  "/about": {
    label: "About",
    title: ["About Our Brooklyn Team", "Sobre nuestro equipo en Brooklyn"],
    description: ["Meet the Brooklyn-based United Home Services team and learn how we help New York families, homeowners, buyers and investors.", "Conozca al equipo de United Home Services en Brooklyn y cómo ayuda a familias, propietarios, compradores e inversionistas de Nueva York."],
  },
  "/resources": {
    label: "Resources",
    title: ["Home Buying & Mortgage Resources", "Recursos sobre compra de vivienda e hipotecas"],
    description: ["Explore educational topics on buying a home, preparing for a mortgage, understanding credit and finding foreclosure assistance in New York.", "Explore temas educativos sobre compra de vivienda, preparación hipotecaria, crédito y asistencia ante ejecuciones hipotecarias en Nueva York."],
  },
  "/contact": {
    label: "Contact",
    title: ["Contact Our Brooklyn Team", "Contacto con nuestro equipo en Brooklyn"],
    description: ["Call United Home Services at 347-313-3248 or contact our Brooklyn team about your real estate and home-related questions in New York.", "Llame al 347-313-3248 o comuníquese con United Home Services en Brooklyn para conversar sobre sus necesidades inmobiliarias y del hogar en Nueva York."],
  },
};

for (const service of publicServices) {
  pages["/services/" + service.slug] = {
    label: service.title.en,
    title: [service.title.en + " in New York", service.title.es + " en Nueva York"],
    description: [service.summary.en, service.summary.es],
  };
}

export const publicPaths = Object.keys(pages);

const business = {
  "@type": ["LocalBusiness", "Organization"],
  "@id": businessId,
  name,
  url: origin + "/",
  logo: origin + "/logo.png",
  image: socialImage,
  telephone: "+1 347-313-3248",
  email: "unitedhomeservicesny@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1510 Gates Ave",
    addressLocality: "Brooklyn",
    addressRegion: "NY",
    addressCountry: "US",
  },
  areaServed: { "@type": "AdministrativeArea", name: "New York" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "15:00" },
  ],
  description: "Brooklyn-based real estate and home-related guidance in New York. Sunday by appointment.",
};

function schema(path, page, description, language) {
  const url = origin + path;
  const graph = [
    business,
    { "@type": "WebSite", "@id": websiteId, url: origin + "/", name, publisher: { "@id": businessId }, inLanguage: ["en", "es"] },
    { "@type": "WebPage", "@id": url + "#webpage", url, name: page.label, description, inLanguage: language, isPartOf: { "@id": websiteId }, about: { "@id": businessId } },
  ];

  if (path !== "/") {
    const trail = ["/", ...(path.startsWith("/services/") ? ["/services"] : []), path];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map((item, index) => ({
        "@type": "ListItem", position: index + 1, name: pages[item].label, item: origin + item,
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function pageHead(pathname, language = "en") {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = Object.hasOwn(pages, path) ? pages[path] : null;
  if (!page) {
    return { title: name, tags: [["meta", { name: "robots", content: "noindex, follow" }]] };
  }
  const index = language === "es" ? 1 : 0;
  const title = page.title[index] + " | " + name;
  const description = page.description[index];
  const url = origin + path;
  const imageAlt = language === "es" ? "Logotipo de United Home Services sobre la vista de Nueva York" : "United Home Services logo over the New York skyline";
  return {
    title,
    tags: [
      ["meta", { name: "description", content: description }],
      ["link", { rel: "canonical", href: url }],
      ...Object.entries({
        "og:type": "website", "og:site_name": name, "og:url": url, "og:title": title,
        "og:description": description, "og:locale": language === "es" ? "es_US" : "en_US",
        "og:image": socialImage, "og:image:type": "image/jpeg", "og:image:width": "1200",
        "og:image:height": "630", "og:image:alt": imageAlt,
      }).map(([property, content]) => ["meta", { property, content }]),
      ...Object.entries({
        "twitter:card": "summary_large_image", "twitter:title": title, "twitter:description": description,
        "twitter:image": socialImage, "twitter:image:alt": imageAlt,
      }).map(([name, content]) => ["meta", { name, content }]),
      ["script", { type: "application/ld+json" }, JSON.stringify(schema(path, page, description, language)).replaceAll("<", "\\u003c")],
    ],
  };
}
