import ChapterPage from "@/components/guide/ChapterPage";
import BugPhilosophyChapter from "@/components/guide/chapters/BugPhilosophy";
import { PageStructuredData } from "@/components/guide/PageStructuredData";
import { getChapter } from "@/lib/chapters";
import { buildChapterMetadata } from "@/lib/seo";

const chapter = getChapter("bug-philosophy")!;

export const metadata = buildChapterMetadata(chapter);

export default function BugPhilosophyPage() {
  return (
    <>
      <PageStructuredData
        title={chapter.title}
        description={chapter.description}
        path={chapter.path}
        chapter={chapter}
      />
      <ChapterPage chapter={chapter}>
        <BugPhilosophyChapter />
      </ChapterPage>
    </>
  );
}
