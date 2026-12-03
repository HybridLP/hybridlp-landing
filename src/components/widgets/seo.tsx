import React from "react";
import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  robots?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
  twitterCard?: string;
  structuredData?: object;
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  robots = "index, follow, max-image-preview:large, max-snippet:-1",
  canonical,
  ogType = "website",
  ogImage = "https://hybridlp.com/og-image.png",
  ogImageAlt = "HybridLP — Gigs x Geeks: Let's find Legal solutions",
  twitterCard = "summary_large_image",
  structuredData,
}) => {
  const siteTitle =
    "HybridLP - Your Legal Network | Legal Solutions & Digital Law Office";
  const defaultDescription =
    "Gigs x Geeks — Let's find Legal solutions. Where there is a right, there is a remedy. Connect with vetted Nigerian lawyers and manage your case seamlessly on HybridLP.";

  const fullTitle = title ? `${title} | HybridLP` : siteTitle;
  const resolvedDesc = description || defaultDescription;
  const resolvedUrl = canonical || "https://hybridlp.com/";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={resolvedDesc} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robots} />
      {canonical && <link rel="canonical" href={canonical} />}
      {canonical && <link rel="alternate" hrefLang="en-NG" href={canonical} />}
      {canonical && <link rel="alternate" hrefLang="x-default" href={canonical} />}

      <meta property="og:site_name" content="HybridLP" />
      <meta property="og:locale" content="en_NG" />
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={resolvedDesc} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:url" content={resolvedUrl} />

      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:site" content="@HybridLP" />
      <meta name="twitter:creator" content="@HybridLP" />
      <meta name="twitter:url" content={resolvedUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={resolvedDesc} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
