import ChapterPage from "@/components/guide/ChapterPage";
import ShapeUp101Chapter from "@/components/guide/chapters/ShapeUp101";
import { PageStructuredData } from "@/components/guide/PageStructuredData";
import { getChapter } from "@/lib/chapters";
import { buildChapterMetadata } from "@/lib/seo";

const chapter = getChapter("shape-up-101")!;

export const metadata = buildChapterMetadata(chapter);

export default function ShapeUp101Page() {
  return (
    <>
      <PageStructuredData
        title={chapter.title}
        description={chapter.description}
        path={chapter.path}
        chapter={chapter}
      />
      <ChapterPage chapter={chapter}>
        <ShapeUp101Chapter />
      </ChapterPage>
    </>
  );
}
