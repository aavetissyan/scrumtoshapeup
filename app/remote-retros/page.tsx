import ChapterPage from "@/components/guide/ChapterPage";
import RemoteRetrosChapter from "@/components/guide/chapters/RemoteRetros";
import { PageStructuredData } from "@/components/guide/PageStructuredData";
import { getChapter } from "@/lib/chapters";
import { buildChapterMetadata } from "@/lib/seo";

const chapter = getChapter("remote-retros")!;

export const metadata = buildChapterMetadata(chapter);

export default function RemoteRetrosPage() {
  return (
    <>
      <PageStructuredData
        title={chapter.title}
        description={chapter.description}
        path={chapter.path}
        chapter={chapter}
      />
      <ChapterPage chapter={chapter}>
        <RemoteRetrosChapter />
      </ChapterPage>
    </>
  );
}
