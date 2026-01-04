export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "From Scrum to Shape Up: Real-World Insights for Distributed Teams",
    description:
      "Battle-tested insights for distributed teams transitioning from Scrum to Shape Up. Learn communication principles, bug management, and effective retrospectives from a PM who made the transition work.",
    author: {
      "@type": "Person",
      name: "Anna Avetisyan",
      url: "https://www.linkedin.com/in/annaav/",
    },
    publisher: {
      "@type": "Person",
      name: "Anna Avetisyan",
    },
    datePublished: "2024-01-01",
    dateModified: new Date().toISOString().split("T")[0],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://scrum-to-shapeup.lovable.app",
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
        item: "https://scrum-to-shapeup.lovable.app",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "From Scrum to Shape Up Guide",
        item: "https://scrum-to-shapeup.lovable.app",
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

