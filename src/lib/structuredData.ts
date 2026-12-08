import { business } from "./business";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mccafferysdrivingschool.com.au";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "DrivingSchool",
    name: business.name,
    url: siteUrl,
    telephone: business.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.suburb,
      addressRegion: business.address.state,
      postalCode: business.address.postcode,
      addressCountry: "AU",
    },
    areaServed: business.serviceAreas.map((name) => ({
      "@type": "Place",
      name,
    })),
    sameAs: [business.facebook],
  };
}
