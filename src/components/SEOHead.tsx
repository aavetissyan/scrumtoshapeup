import { Helmet } from "react-helmet";

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
  author?: string;
  publishedDate?: string;
  modifiedDate?: string;
}

const SEOHead = ({
  title = "From Scrum to Shape Up: Real-World Insights for Distributed Teams",
  description = "Battle-tested insights for distributed teams transitioning from Scrum to Shape Up. Learn communication principles, bug management, and effective retrospectives from a PM who made the transition work.",
  canonicalUrl = "https://scrum-to-shapeup.lovable.app",
  ogImage = "/og-image.png",
  author = "Anna Avetisyan",
  publishedDate = "2024-01-01",
  modifiedDate = new Date().toISOString().split("T")[0],
}: SEOHeadProps) => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description,
    author: {
      "@type": "Person",
      name: author,
      url: "https://www.linkedin.com/in/annaav/",
    },
    publisher: {
      "@type": "Person",
      name: author,
    },
    datePublished: publishedDate,
    dateModified: modifiedDate,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    articleSection: "Project Management",
    keywords: [
      "Shape Up",
      "Scrum",
      "Agile",
      "Project Management",
      "Distributed Teams",
      "Remote Work",
      "Product Development",
      "Methodology Transition",
      "Team Communication",
      "Bug Management",
      "Retrospectives",
    ],
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: canonicalUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "From Scrum to Shape Up Guide",
        item: canonicalUrl,
      },
    ],
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <html lang="en" />
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Keywords */}
      <meta
        name="keywords"
        content="Shape Up, Scrum, Agile, Project Management, Distributed Teams, Remote Work, Product Development, Methodology Transition, Team Communication, Bug Management, Retrospectives, Anna Avetisyan"
      />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="article" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="From Scrum to Shape Up" />
      <meta property="og:locale" content="en_US" />
      <meta property="article:author" content={author} />
      <meta property="article:published_time" content={publishedDate} />
      <meta property="article:modified_time" content={modifiedDate} />
      <meta property="article:section" content="Project Management" />
      <meta property="article:tag" content="Shape Up" />
      <meta property="article:tag" content="Scrum" />
      <meta property="article:tag" content="Agile" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Source+Sans+3:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />

      {/* Structured Data */}
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbData)}</script>
    </Helmet>
  );
};

export default SEOHead;
