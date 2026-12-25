"use client";

import { useEffect, useState, type ReactNode } from "react";
import TableOfContents from "./TableOfContents";
import AuthorFooter from "./AuthorFooter";
import ReadingProgress from "./ReadingProgress";
import SkipToContent from "./SkipToContent";
import { AnalyticsWrapper } from "@/components/AnalyticsWrapper";
import { chapters } from "@/lib/chapters";

type GuideShellProps = {
  children: ReactNode;
  pageName: string;
  activeChapterSlug?: string | null;
};

const GuideShell = ({
  children,
  pageName,
  activeChapterSlug = null,
}: GuideShellProps) => {
  const [activeSection, setActiveSection] = useState(
    activeChapterSlug ?? "overview"
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;

    const main = document.getElementById("main-content");
    if (main instanceof HTMLElement) {
      // Keep focus in the content region after client navigations so the
      // skip link does not remain focused and become visible.
      main.focus({ preventScroll: true });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      }
    );

    const sectionElements = document.querySelectorAll(
      "section[id], header[id], h2[id], article[id]"
    );
    sectionElements.forEach((el) => observer.observe(el));

    if (window.location.hash) {
      const hashId = window.location.hash.slice(1);
      const target = document.getElementById(hashId);
      if (target) {
        // Allow layout to settle before scrolling to deep links
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }

    return () => observer.disconnect();
  }, [activeChapterSlug, pageName]);

  const navSections = [
    {
      id: "overview",
      title: "Overview",
      href: "/",
      level: 1,
    },
    ...chapters.map((chapter) => ({
      id: chapter.slug,
      title: chapter.shortTitle,
      href: chapter.path,
      level: 1,
      children: chapter.subsections.map((sub) => ({
        id: sub.id,
        title: sub.title,
        href: `${chapter.path}#${sub.id}`,
        level: 2,
      })),
    })),
  ];

  return (
    <AnalyticsWrapper pageName={pageName}>
      <SkipToContent />
      <ReadingProgress />

      <div className="min-h-screen bg-background">
        <TableOfContents
          sections={navSections}
          activeSection={activeSection}
          activeChapterSlug={activeChapterSlug}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="lg:ml-72 min-h-screen outline-none"
        >
          <div className="max-w-[720px] mx-auto px-6 pt-16 pb-12 lg:py-16">
            {children}
            <AuthorFooter />
          </div>
        </main>
      </div>
    </AnalyticsWrapper>
  );
};

export default GuideShell;
