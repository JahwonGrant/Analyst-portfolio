// Site configuration constants
export const siteConfig = {
  name: "Jahwon Grant, MBA",
  description: "Business Analytics & Intelligence Professional",
  url: process.env.NEXT_PUBLIC_APP_URL || "",
  ogImage: "/images/og-image.jpg",
  links: {
    linkedin: "https://linkedin.com/in/jahwongrant",
    github: "https://github.com/JahwonGrant",
    twitter: "https://twitter.com/jahwongrant",
    email: "mailto:jahwongrant@gmail.com",
  },
}

// Default SEO configuration
export const defaultSeo = {
  title: "Jahwon Grant, MBA | Business Analytics & Intelligence Professional",
  description:
    "Business Analytics & Intelligence Professional with an MBA in Business Analytics, combining business analytics, enterprise reporting, and process improvement to drive operational excellence, financial performance, and strategic decision-making.",
  canonical: siteConfig.url,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: "Jahwon Grant, MBA | Business Analytics & Intelligence Professional",
    description:
      "Business Analytics & Intelligence Professional with an MBA in Business Analytics, combining business analytics, enterprise reporting, and process improvement to drive operational excellence, financial performance, and strategic decision-making.",
    siteName: "Jahwon Grant Portfolio",
    images: [
      {
        url: `${siteConfig.url}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
        alt: "Jahwon Grant, MBA - Business Analytics & Intelligence Professional",
      },
    ],
  },
  twitter: {
    handle: "@jahwongrant",
    site: "@jahwongrant",
    cardType: "summary_large_image",
  },
}
