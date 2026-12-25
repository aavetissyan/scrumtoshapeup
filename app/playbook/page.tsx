import ChapterPage from "@/components/guide/ChapterPage";
import PlaybookChapter from "@/components/guide/chapters/Playbook";
import { PageStructuredData } from "@/components/guide/PageStructuredData";
import { getChapter } from "@/lib/chapters";
import { buildChapterMetadata } from "@/lib/seo";

const chapter = getChapter("playbook")!;

export const metadata = buildChapterMetadata(chapter);

export default function PlaybookPage() {
  return (
    <>
      <PageStructuredData
        title={chapter.title}
        description={chapter.description}
        path={chapter.path}
        chapter={chapter}
      />
      <ChapterPage chapter={chapter}>
        <PlaybookChapter />
      </ChapterPage>
    </>
  );
}
