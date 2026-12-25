import ChapterPage from "@/components/guide/ChapterPage";
import ConclusionChapter from "@/components/guide/chapters/Conclusion";
import { PageStructuredData } from "@/components/guide/PageStructuredData";
import { getChapter } from "@/lib/chapters";
import { buildChapterMetadata } from "@/lib/seo";

const chapter = getChapter("conclusion")!;

export const metadata = buildChapterMetadata(chapter);

export default function ConclusionPage() {
  return (
    <>
      <PageStructuredData
        title={chapter.title}
        description={chapter.description}
        path={chapter.path}
        chapter={chapter}
      />
      <ChapterPage chapter={chapter}>
        <ConclusionChapter />
      </ChapterPage>
    </>
  );
}
