"use client";

import type { ReactNode } from "react";
import GuideShell from "./GuideShell";
import AuthorCredit from "./AuthorCredit";
import ConversionCard from "./ConversionCard";
import ChapterNav from "./ChapterNav";
import ChapterFaq from "./ChapterFaq";
import SocialShare from "./SocialShare";
import { getAdjacentChapters, type Chapter } from "@/lib/chapters";
import { getChapterFaqs } from "@/lib/faqs";

type ChapterPageProps = {
  chapter: Chapter;
  children: ReactNode;
};

const ChapterPage = ({ chapter, children }: ChapterPageProps) => {
  const { previous, next } = getAdjacentChapters(chapter.slug);
  const faqs = getChapterFaqs(chapter.slug);

  return (
    <GuideShell pageName={chapter.slug} activeChapterSlug={chapter.slug}>
      <article className="prose-guide" id={chapter.slug}>
        <header className="mb-10 scroll-mt-8">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            {chapter.title}
          </h1>
          <AuthorCredit location="hero" />
        </header>

        {children}

        <ChapterFaq items={faqs} />
        <ConversionCard />
        <ChapterNav previous={previous} next={next} />
        <SocialShare path={chapter.path} title={chapter.title} />
      </article>
    </GuideShell>
  );
};

export default ChapterPage;
