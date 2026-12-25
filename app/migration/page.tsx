import ChapterPage from "@/components/guide/ChapterPage";
import MigrationChapter from "@/components/guide/chapters/Migration";
import { PageStructuredData } from "@/components/guide/PageStructuredData";
import { getChapter } from "@/lib/chapters";
import { buildChapterMetadata } from "@/lib/seo";

const chapter = getChapter("migration")!;

export const metadata = buildChapterMetadata(chapter);

export default function MigrationPage() {
  return (
    <>
      <PageStructuredData
        title={chapter.title}
        description={chapter.description}
        path={chapter.path}
        chapter={chapter}
      />
      <ChapterPage chapter={chapter}>
        <MigrationChapter />
      </ChapterPage>
    </>
  );
}
