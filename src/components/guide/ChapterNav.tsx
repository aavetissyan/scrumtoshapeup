import Link from "next/link";
import type { Chapter } from "@/lib/chapters";

type ChapterNavProps = {
  previous: Chapter | null;
  next: Chapter | null;
};

const ChapterNav = ({ previous, next }: ChapterNavProps) => {
  return (
    <nav
      className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row gap-4 sm:justify-between"
      aria-label="Chapter navigation"
    >
      {previous ? (
        <Link
          href={previous.path}
          className="group text-left text-foreground/80 hover:text-foreground transition-colors"
        >
          <span className="block text-xs uppercase tracking-wide text-foreground/60 mb-1">
            Previous
          </span>
          <span className="font-medium underline-offset-2 group-hover:underline">
            {previous.shortTitle}
          </span>
        </Link>
      ) : (
        <Link
          href="/"
          className="group text-left text-foreground/80 hover:text-foreground transition-colors"
        >
          <span className="block text-xs uppercase tracking-wide text-foreground/60 mb-1">
            Previous
          </span>
          <span className="font-medium underline-offset-2 group-hover:underline">
            Overview
          </span>
        </Link>
      )}

      {next ? (
        <Link
          href={next.path}
          className="group text-left sm:text-right text-foreground/80 hover:text-foreground transition-colors"
        >
          <span className="block text-xs uppercase tracking-wide text-foreground/60 mb-1">
            Next
          </span>
          <span className="font-medium underline-offset-2 group-hover:underline">
            {next.shortTitle}
          </span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
};

export default ChapterNav;
