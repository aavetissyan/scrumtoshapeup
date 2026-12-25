export type ChapterSubsection = {
  id: string;
  title: string;
};

export type Chapter = {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  subsections: ChapterSubsection[];
};

export const SITE_URL = "https://scrumtoshapeup.com";
export const ASK_ANNA_URL = "https://ask.scrumtoshapeup.com";
export const PERSONAL_SITE_URL = "https://annaavetisyan.me";
export const CONSULTING_EMAIL = "aavetissyan@gmail.com";
export const CONSULTING_MAILTO =
  "mailto:aavetissyan@gmail.com?subject=Scrum%20to%20Shape%20Up%20sanity%20check";

export const chapters: Chapter[] = [
  {
    slug: "shape-up-101",
    path: "/shape-up-101/",
    title: "Shape Up 101: What You Need to Know",
    shortTitle: "Shape Up 101",
    description:
      "A clear primer on Shape Up concepts, appetite, cycles, and how the methodology differs from Scrum.",
    subsections: [
      { id: "what-is-shape-up", title: "What is Shape Up?" },
      { id: "key-concepts", title: "Key Concepts" },
      { id: "differs-from-scrum", title: "Shape Up vs Scrum" },
      { id: "common-problems", title: "Common Problems" },
      { id: "what-shape-up-solves", title: "What Shape Up Solves" },
    ],
  },
  {
    slug: "migration",
    path: "/migration/",
    title: "Part I: The Great Migration",
    shortTitle: "Migration",
    description:
      "Why one distributed team moved from Scrum to Shape Up, what changed, and how to decide what fits your context.",
    subsections: [
      { id: "why-we-changed", title: "Why We Changed" },
      { id: "our-context", title: "Our Context" },
      { id: "why-shape-up-matched", title: "Why Shape Up Matched" },
      { id: "when-scrum-makes-sense", title: "When Scrum Still Fits" },
      { id: "transition-story", title: "Transition Story" },
      { id: "decision-framework", title: "Decision Framework" },
    ],
  },
  {
    slug: "communication",
    path: "/communication/",
    title: "Part II: Communication That Actually Works",
    shortTitle: "Communication",
    description:
      "Mindset shifts, a four-part message structure, and 11 communication principles that reduce friction on distributed teams.",
    subsections: [
      { id: "mindset", title: "Team Dynamics Mindset" },
      { id: "four-part-message", title: "Four-Part Messages" },
      { id: "eleven-principles", title: "11 Principles" },
    ],
  },
  {
    slug: "bug-philosophy",
    path: "/bug-philosophy/",
    title: "Part III: The Bug Philosophy Revolution",
    shortTitle: "Bug Philosophy",
    description:
      "A practical framework for treating bugs strategically instead of personally, with clear triage principles.",
    subsections: [
      { id: "confession", title: "Confession Time" },
      { id: "two-types", title: "Two Types of Bugs" },
      { id: "strategic-management", title: "Strategic Management" },
    ],
  },
  {
    slug: "remote-retros",
    path: "/remote-retros/",
    title: "Part IV: Effective Remote Retrospectives",
    shortTitle: "Remote Retros",
    description:
      "Why traditional retros fail remotely, and how Lightning Jam sessions create better action items in 55 minutes.",
    subsections: [
      { id: "problem-with-traditional", title: "Traditional Retro Problems" },
      { id: "lightning-jam", title: "Lightning Jam" },
      { id: "fifty-five-minute-process", title: "55-Minute Process" },
    ],
  },
  {
    slug: "playbook",
    path: "/playbook/",
    title: "Part V: Your Implementation Playbook",
    shortTitle: "Playbook",
    description:
      "A realistic 90-day Shape Up transition timeline plus a practical pitch template you can reuse.",
    subsections: [
      { id: "days-1-30", title: "Days 1-30" },
      { id: "days-31-60", title: "Days 31-60" },
      { id: "days-61-90", title: "Days 61-90" },
      { id: "pitch-template", title: "Pitch Template" },
    ],
  },
  {
    slug: "conclusion",
    path: "/conclusion/",
    title: "Conclusion",
    shortTitle: "Conclusion",
    description:
      "What the Scrum-to-Shape-Up journey really taught us, and how to adapt any methodology to your team's problems.",
    subsections: [],
  },
];

export function getChapter(slug: string): Chapter | undefined {
  return chapters.find((chapter) => chapter.slug === slug);
}

export function getAdjacentChapters(slug: string): {
  previous: Chapter | null;
  next: Chapter | null;
} {
  const index = chapters.findIndex((chapter) => chapter.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index > 0 ? chapters[index - 1] : null,
    next: index < chapters.length - 1 ? chapters[index + 1] : null,
  };
}

export const overviewDescription =
  "A practical guide to transitioning from Scrum to Shape Up. Real-world insights on methodology change, distributed team communication, and bug management.";
