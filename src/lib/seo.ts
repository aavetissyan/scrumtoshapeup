import type { Metadata } from "next";
import { SITE_URL, overviewDescription, type Chapter } from "@/lib/chapters";

const defaultTitle = "From Scrum to Shape Up: The Modern Project Manager's Guide";
const defaultImage = `${SITE_URL}/og-image.png`;

const baseKeywords = [
  "scrum to shape up",
  "shape up transition",
  "shape up implementation",
  "agile transformation",
  "shape up vs scrum",
  "distributed team management",
  "shape up methodology",
];

export function buildPageMetadata({
  title,
  description,
  path,
  type = "article",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path.replace(/\/$/, "")}`;
  const canonical = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title,
    description,
    authors: [{ name: "Anna Avetisyan", url: "https://annaavetisyan.me" }],
    keywords: baseKeywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type,
      title,
      description,
      url,
      siteName: "From Scrum to Shape Up",
      locale: "en_US",
      images: [
        {
          url: defaultImage,
          width: 1200,
          height: 630,
          alt: "From Scrum to Shape Up - A practical guide for distributed teams",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@anachiee",
      images: [defaultImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildOverviewMetadata(): Metadata {
  return buildPageMetadata({
    title: defaultTitle,
    description: overviewDescription,
    path: "/",
    type: "website",
  });
}

export function buildChapterMetadata(chapter: Chapter): Metadata {
  return buildPageMetadata({
    title: `${chapter.title} | From Scrum to Shape Up`,
    description: chapter.description,
    path: chapter.path,
  });
}

export function buildPrivacyMetadata(): Metadata {
  return buildPageMetadata({
    title: "Privacy | From Scrum to Shape Up",
    description:
      "How scrumtoshapeup.com uses Google Analytics (GA4) and Mixpanel for analytics and session recording.",
    path: "/privacy/",
    type: "website",
  });
}
