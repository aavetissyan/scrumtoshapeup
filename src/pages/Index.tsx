import { useState, useEffect } from "react";
import TableOfContents from "@/components/guide/TableOfContents";
import GuideContent from "@/components/guide/GuideContent";
import AuthorFooter from "@/components/guide/AuthorFooter";
import ReadingProgress from "@/components/guide/ReadingProgress";
import { Helmet } from "react-helmet";

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    level: 1,
  },
  {
    id: "shape-up-101",
    title: "Shape Up 101",
    level: 1,
    children: [
      { id: "shape-up-101", title: "What is Shape Up?", level: 2 },
    ],
  },
  {
    id: "part-1-migration",
    title: "Part I: The Great Migration",
    level: 1,
    children: [
      { id: "part-1-migration", title: "Why We Changed", level: 2 },
    ],
  },
  {
    id: "part-2-communication",
    title: "Part II: Communication",
    level: 1,
    children: [
      { id: "part-2-communication", title: "11 Principles", level: 2 },
    ],
  },
  {
    id: "part-3-bugs",
    title: "Part III: Bug Philosophy",
    level: 1,
    children: [
      { id: "part-3-bugs", title: "Two Types Framework", level: 2 },
    ],
  },
  {
    id: "part-4-retrospectives",
    title: "Part IV: Retrospectives",
    level: 1,
    children: [
      { id: "part-4-retrospectives", title: "Lightning Jam Method", level: 2 },
    ],
  },
  {
    id: "part-5-playbook",
    title: "Part V: Implementation",
    level: 1,
    children: [
      { id: "part-5-playbook", title: "90-Day Timeline", level: 2 },
    ],
  },
  {
    id: "conclusion",
    title: "Conclusion",
    level: 1,
  },
];

const Index = () => {
  const [activeSection, setActiveSection] = useState("introduction");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      }
    );

    const sectionElements = document.querySelectorAll("section[id], header[id]");
    sectionElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Helmet>
        <title>From Scrum to Shape Up: Real-World Insights for Distributed Teams</title>
        <meta
          name="description"
          content="Battle-tested insights for distributed teams transitioning from Scrum to Shape Up. Learn communication principles, bug management, and effective retrospectives."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Source+Sans+3:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      <ReadingProgress />

      <div className="min-h-screen bg-background">
        <TableOfContents sections={sections} activeSection={activeSection} />

        {/* Main Content */}
        <main className="lg:ml-72 min-h-screen">
          <div className="max-w-[720px] mx-auto px-6 py-12 lg:py-16">
            <GuideContent />
            <AuthorFooter />
          </div>
        </main>
      </div>
    </>
  );
};

export default Index;