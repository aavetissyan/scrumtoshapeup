export type FaqItem = {
  question: string;
  answer: string;
};

/** Short Q&A drawn from existing guide text for each chapter. */
export const chapterFaqs: Record<string, FaqItem[]> = {
  "shape-up-101": [
    {
      question: "What is Shape Up?",
      answer:
        "Shape Up is a product development methodology created by Ryan Singer and the team at Basecamp. The core philosophy is to ask \"How much time is this worth?\" instead of \"How long will this take?\"",
    },
    {
      question: "What is appetite in Shape Up?",
      answer:
        "Appetite is how much time you are willing to spend on something, not how much time you think it will take. When you hit your appetite limit, you stop. No extensions.",
    },
    {
      question: "How do Shape Up cycles work?",
      answer:
        "Shape Up works in 6-week cycles rather than 2-week sprints. Each cycle has 6 weeks of building and 2 weeks of cool-down for bug fixes, exploration, and planning.",
    },
  ],
  migration: [
    {
      question: "Why leave Scrum for Shape Up?",
      answer:
        "Scrum is not broken, but every methodology works best in specific contexts. This team's challenges included lost business context across continents, scope commitments that broke under inaccurate estimates, and planning overhead that stopped adding value.",
    },
    {
      question: "When does Scrum still make sense?",
      answer:
        "Scrum still makes sense for new teams that need structure, fixed scope requirements, regular delivery rhythm, client services that expect sprint-based updates, and maintenance-heavy work with lots of small predictable tasks.",
    },
    {
      question: "What is the key insight when choosing a methodology?",
      answer:
        "Scrum optimizes for predictability. Shape Up optimizes for outcomes. Both can work excellently. The question is which matches your team's current context and challenges.",
    },
  ],
  communication: [
    {
      question: "What mindset improves team dynamics?",
      answer:
        "When someone appears frustrated or difficult in team interactions, they are almost always responding to the situation, not attacking you personally. Feedback often reflects the role or situation someone is in.",
    },
    {
      question: "What is the four-part message structure?",
      answer:
        "Every request, question, or problem report benefits from including four elements: MAIN ISSUE, CONTEXT, INVESTIGATION, and REQUEST. Complete context upfront reduces endless clarification cycles.",
    },
    {
      question: "Why do communication principles matter during a Shape Up transition?",
      answer:
        "When you streamline processes and reduce ceremony, strong communication patterns become even more critical for team success. These practices address specific friction points and build momentum.",
    },
  ],
  "bug-philosophy": [
    {
      question: "Are bugs always a sign of poor work quality?",
      answer:
        "No. Bugs are not always indicators of poor work quality. Many fall into categories like legitimate discovery, communication gaps, environmental issues, emergent complexity, or changing requirements.",
    },
    {
      question: "What are the two types of bugs?",
      answer:
        "Type 1 bugs are current iteration issues within agreed scope and need immediate investigation. Type 2 bugs are production legacy issues that should compete with other product work instead of being treated as automatic crises.",
    },
    {
      question: "How should teams prioritize bug fixes?",
      answer:
        "Bugs compete with features for development time. Include them in planning, quantify opportunity cost, and ask whether fixing a bug is more valuable than what the team could build instead.",
    },
  ],
  "remote-retros": [
    {
      question: "Why do traditional retrospectives struggle remotely?",
      answer:
        "They suffer from recency bias, vocal members dominating quieter ones, and vague action items like \"communicate better\" that nobody follows up on.",
    },
    {
      question: "What is a Lightning Jam session?",
      answer:
        "Lightning Jam is a timed retrospective format that uses anonymous sticky notes, clustering, solution brainstorming, voting, and concrete action planning so quieter members contribute as much as vocal ones.",
    },
    {
      question: "How long is the Lightning Jam process?",
      answer:
        "The process runs about 55 minutes: problem identification, clustering, solution brainstorming, voting and prioritization, then action planning with specific owners and follow-up dates.",
    },
  ],
  playbook: [
    {
      question: "How long should a Shape Up transition take?",
      answer:
        "A realistic timeline is about 90 days: foundation building in days 1-30, first cycle execution in days 31-60, then optimization and scaling in days 61-90. You cannot change everything overnight.",
    },
    {
      question: "What belongs in a Shape Up pitch?",
      answer:
        "A useful pitch covers the problem statement, appetite, solution approach, rabbit holes to avoid, and success metrics so builders understand both the problem and the constraints.",
    },
    {
      question: "What should teams do in the first cool-down?",
      answer:
        "Use cool-down for bug fixes, exploration, and planning. Run a thorough retrospective of the first cycle, document challenges and successes, and adjust the process based on team feedback.",
    },
  ],
  conclusion: [
    {
      question: "What is the best methodology?",
      answer:
        "The best methodology is the one that solves your specific problems. The goal is not to follow Shape Up perfectly or any other methodology. The goal is to find the approach that helps your team do their best work.",
    },
    {
      question: "Should teams abandon Scrum completely?",
      answer:
        "No. This team did not abandon Scrum because it was broken. They evolved their approach because their context demanded it, and kept useful practices while adapting others.",
    },
    {
      question: "What should teams remember before transitioning?",
      answer:
        "Start with problems not solutions, adapt instead of adopting blindly, invest in communication, embrace imperfection, and make transitions gradual so you can tell what is working.",
    },
  ],
};

export function getChapterFaqs(slug: string): FaqItem[] {
  return chapterFaqs[slug] ?? [];
}
