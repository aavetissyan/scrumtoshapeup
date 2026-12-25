import { SITE_URL, type Chapter } from "@/lib/chapters";
import { getChapterFaqs, type FaqItem } from "@/lib/faqs";
import { annaPerson } from "@/lib/person";

type PageStructuredDataProps = {
  title: string;
  description: string;
  path: string;
  chapter?: Chapter;
  faqs?: FaqItem[];
};

export function PageStructuredData({
  title,
  description,
  path,
  chapter,
  faqs,
}: PageStructuredDataProps) {
  const pageUrl =
    path === "/" ? SITE_URL : `${SITE_URL}${path.replace(/\/$/, "")}`;

  const resolvedFaqs = faqs ?? (chapter ? getChapterFaqs(chapter.slug) : []);

  const personData = {
    "@context": "https://schema.org",
    ...annaPerson,
  };

  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    author: annaPerson,
    publisher: annaPerson,
    datePublished: "2026-01-23",
    dateModified: "2026-12-25",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    image: `${SITE_URL}/og-image.png`,
    articleSection: "Project Management",
  };

  const breadcrumbItems = chapter
    ? [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: chapter.title,
          item: pageUrl,
        },
      ]
    : [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
      ];

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  const faqData =
    resolvedFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: resolvedFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
      {faqData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
        />
      )}
    </>
  );
}
