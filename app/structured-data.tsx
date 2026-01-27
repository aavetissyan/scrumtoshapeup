export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "From Scrum to Shape Up: The Modern Project Manager's Guide",
    description:
      "A practical guide to transitioning from Scrum to Shape Up. Real-world insights on methodology change, distributed team communication, and bug management from an 8-year PM veteran.",
    author: {
      "@type": "Person",
      name: "Anna Avetisyan",
      url: "https://www.linkedin.com/in/annaav/",
    },
    publisher: {
      "@type": "Person",
      name: "Anna Avetisyan",
    },
    datePublished: "2026-01-23",
    dateModified: "2026-01-23",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://scrumtoshapeup.com",
    },
    image: "https://scrumtoshapeup.com/og-image.png",
    articleSection: "Project Management",
    keywords: [
      "scrum to shape up",
      "shape up transition",
      "shape up implementation",
      "agile transformation",
      "shape up vs scrum",
      "distributed team management",
      "shape up methodology",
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
        item: "https://scrumtoshapeup.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "From Scrum to Shape Up Guide",
        item: "https://scrumtoshapeup.com",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData),
        }}
      />
    </>
  );
}

