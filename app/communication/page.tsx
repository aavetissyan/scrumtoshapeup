import ChapterPage from "@/components/guide/ChapterPage";
import CommunicationChapter from "@/components/guide/chapters/Communication";
import { PageStructuredData } from "@/components/guide/PageStructuredData";
import { getChapter } from "@/lib/chapters";
import { buildChapterMetadata } from "@/lib/seo";

const chapter = getChapter("communication")!;

export const metadata = buildChapterMetadata(chapter);

export default function CommunicationPage() {
  return (
    <>
      <PageStructuredData
        title={chapter.title}
        description={chapter.description}
        path={chapter.path}
        chapter={chapter}
      />
      <ChapterPage chapter={chapter}>
        <CommunicationChapter />
      </ChapterPage>
    </>
  );
}
