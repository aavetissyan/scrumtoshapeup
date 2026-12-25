import AskAnnaCallout from "../AskAnnaCallout";
import ComparisonTable from "../ComparisonTable";

const ShapeUp101Chapter = () => {
  return (
    <>
<p className="text-lg text-muted-foreground mb-8">
          If you're unfamiliar with Shape Up, here's what you need to understand before reading about our experience.
        </p>

        <h2 id="what-is-shape-up" className="text-xl font-semibold mb-3 mt-8 text-foreground scroll-mt-8">What IS Shape Up?</h2>
        <p>
          Shape Up is a product development methodology created by Ryan Singer and the team at Basecamp. They developed it after years of struggling with traditional approaches and published it as a free book in 2019.
        </p>
        <p>
          <strong>The core philosophy:</strong> Instead of asking "How long will this take?" ask "How much time is this worth?"
        </p>
        <p>
          Think of it as budget-based planning. Traditional methods try to estimate the cost of a predefined scope. Shape Up sets a time budget and asks what's the best solution we can create within that constraint.
        </p>

        <h2 id="key-concepts" className="text-xl font-semibold mb-3 mt-8 text-foreground scroll-mt-8">Key Shape Up Concepts</h2>
        
        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Appetite</h3>
        <p>
          Appetite = How much time you're willing to spend on something, not how much time you think it will take.
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li><strong>Traditional approach:</strong> "This feature will probably take 4 sprints"</li>
          <li><strong>Shape Up approach:</strong> "This feature is worth 6 weeks of our time, maximum"</li>
        </ul>
        <p>When you hit your appetite limit, you stop. No extensions. This forces creative problem-solving within constraints.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Cycles</h3>
        <p>Shape Up works in 6-week cycles (not 2-week sprints). Each cycle has:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>6 weeks of building (uninterrupted work time)</li>
          <li>2 weeks of cool-down (bug fixes, exploration, planning)</li>
        </ul>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Shaping vs Building</h3>
        <p>
          <strong>Shaping</strong> = Figuring out what problem to solve and roughly how (done by senior team members who understand both business and technical constraints)
        </p>
        <p>
          <strong>Building</strong> = Actually implementing the solution (done by the development team)
        </p>
        <p>These happen separately. While one team builds, shapers prepare options for the next cycle.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Betting Table</h3>
        <p>Every 6 weeks, senior stakeholders meet to decide:</p>

      <AskAnnaCallout />

        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Which shaped work gets built next</li>
          <li>Which teams work on what</li>
          <li>What gets delayed or dropped</li>
        </ul>
        <p>It's called "betting" because you're placing bets on which problems are worth solving now.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Circuit Breaker</h3>
        <p>
          A hard time limit that prevents projects from dragging on forever. When you hit your appetite, you stop. This prevents the "90% done for 6 months" problem.
        </p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">No Backlogs</h3>
        <p>
          Shape Up doesn't maintain traditional product backlogs. Ideas compete fresh each cycle. If something isn't important enough to shape and bet on this cycle, it waits.
        </p>

        <h2 id="differs-from-scrum" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">How Shape Up Differs from Scrum</h2>
        <ComparisonTable
          rows={[
            { aspect: "Time Commitment", scrum: "Estimate how long work takes", shapeUp: "Decide how long work is worth" },
            { aspect: "Planning Cycle", scrum: "2-week sprints, ongoing grooming", shapeUp: "6-week cycles, shaped in advance" },
            { aspect: "Scope Management", scrum: "Fixed scope per sprint", shapeUp: "Flexible scope within appetite" },
            { aspect: "Backlog", scrum: "Maintained product backlog", shapeUp: "No backlog, fresh betting" },
            { aspect: "Team Structure", scrum: "Stable scrum teams", shapeUp: "Dynamic teams per project" },
            { aspect: "Progress Tracking", scrum: "Velocity, burndowns, story points", shapeUp: "Hill charts, appetite remaining" },
            { aspect: "Meetings", scrum: "Daily standups, planning, retros", shapeUp: "Minimal meetings, async updates" },
          ]}
        />

        <h2 id="common-problems" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Common Problems with Traditional Approaches</h2>
        <p>Most teams experience these issues:</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Estimation Problem</h3>
        <p>We pretend we can accurately estimate complex, creative work. These estimates are frequently wrong, leading to stress and broken commitments.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Backlog Problem</h3>
        <p>Product backlogs grow infinitely. They become a dumping ground for ideas that never get implemented, yet the team keeps working on what actually matters regardless of what's in the backlog.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Sprint Problem</h3>
        <p>Two-week sprints can force teams to artificially break down meaningful work just to fit the time constraint, rather than letting teams deliver complete, coherent solutions.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Alignment Problem</h3>
        <p>Development teams often execute well within their sprints, but lack organizational alignment. Teams know what to build but not why, leading to feature factory mode rather than problem-solving mode.</p>

        <h2 id="what-shape-up-solves" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">What Shape Up Aims to Solve</h2>
        <p>Shape Up addresses these problems by:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Giving teams uninterrupted time for deep work</li>
          <li>Setting clear boundaries so work doesn't drag on</li>
          <li>Eliminating estimation guesswork by setting appetite upfront</li>
          <li>Focusing on outcomes rather than outputs</li>
          <li>Reducing meetings through asynchronous work</li>
        </ul>
    </>
  );
};

export default ShapeUp101Chapter;
