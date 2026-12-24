export const SITE_ORIGIN = "https://packyatra.com";

export const PACKYATRA_SOCIAL_SAME_AS = [
  "https://www.facebook.com/profile.php?id=61588337520152",
  "https://www.instagram.com/pack.yatra",
];

export const PACKYATRA_ORGANIZATION_SCHEMA = {
  "@type": "Organization",
  "@id": `${SITE_ORIGIN}/#organization`,
  name: "PackYatra Relocation Pvt. Ltd.",
  alternateName: "PackYatra",
  url: `${SITE_ORIGIN}/`,
  logo: `${SITE_ORIGIN}/Images/packyatra-logo.svg`,
  image: `${SITE_ORIGIN}/Images/moving-team.webp`,
  description:
    "Trusted packers and movers in Bangalore and across India for within-city shifting, intercity household relocation, enclosed hydraulic car shifting, bike transport, and warehousing.",
  telephone: "+91-80-4729-1107",
  email: "info@packyatra.com",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "122, 4th Main, 1st Stage, 1st Phase, West of Chord Road, Manjunath Nagar",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560010",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-80-4729-1107",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Kannada"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-90715-35535",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Kannada"],
    },
  ],
  sameAs: PACKYATRA_SOCIAL_SAME_AS,
};

export const PACKYATRA_WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}/#website`,
  url: `${SITE_ORIGIN}/`,
  name: "PackYatra – Packers and Movers in Bangalore & Pan-India",
  description:
    "Instant moving quotes, within-city shifting across 50 Bangalore areas, enclosed car shifting, and verified intercity corridors across India.",
  publisher: { "@id": `${SITE_ORIGIN}/#organization` },
};
