import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GuideSectionProps {
  id: string;
  title: string;
  level?: 1 | 2 | 3;
  children: ReactNode;
  className?: string;
}

const GuideSection = ({ id, title, level = 2, children, className }: GuideSectionProps) => {
  const HeadingTag = `h${level}` as keyof JSX.IntrinsicElements;
  
  return (
    <section id={id} className={cn("scroll-mt-8", className)}>
      <HeadingTag
        className={cn(
          "font-display text-foreground",
          level === 1 && "text-4xl font-bold mb-6 tracking-tight",
          level === 2 && "text-2xl font-semibold mb-4 mt-12",
          level === 3 && "text-xl font-semibold mb-3 mt-8"
        )}
      >
        {title}
      </HeadingTag>
      <div className="prose-guide">{children}</div>
    </section>
  );
};

export default GuideSection;