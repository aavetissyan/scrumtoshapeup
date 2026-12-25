import AskAnnaCallout from "../AskAnnaCallout";

const RemoteRetrosChapter = () => {
  return (
    <>
<p className="text-lg text-muted-foreground mb-8">
          The Lightning Jam method that drives real change.
        </p>

        <h2 id="problem-with-traditional" className="text-xl font-semibold mb-3 mt-8 text-foreground scroll-mt-8">The Problem with Traditional Retrospectives</h2>
        <p>
          Most retrospectives follow the familiar pattern of asking what went well, what didn't go well, and what action items emerge. While this structure seems logical, it consistently produces the same disappointing results.
        </p>
        <p>
          The format suffers from <strong>recency bias</strong> - teams only remember the last week's events while forgetting important patterns from earlier in the sprint. Vocal team members dominate the discussion while quieter members stay silent, even when they have valuable insights. The action items that emerge tend to be vague commitments like "communicate better" that nobody follows up on.
        </p>
        <p>
          Remote retrospectives amplify these challenges. Team members multitask during video calls, reducing engagement. Cultural differences and language barriers make some team members hesitant to speak up. Without non-verbal cues, facilitators can't read the room.
        </p>

        <h2 id="lightning-jam" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Lightning Jam Sessions</h2>
        <p>
          We adopted Lightning Jam sessions from Design Sprint methodology, and they've transformed how our team runs retrospectives. The format combines individual and group work, ensuring everyone contributes regardless of communication style or seniority.
        </p>
        <p>
          <strong>The core innovation is simple:</strong> start with silent individual work before moving to group discussion. This approach eliminates the dominance of vocal team members and creates space for everyone to contribute equally. Ideas go on the board without names attached, removing ego and hierarchy from the discussion.
        </p>

        <h2 id="fifty-five-minute-process" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">The 55-Minute Process</h2>

        <div className="space-y-6 my-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">1</span>
              <h3 className="text-lg font-semibold">Problem Identification (10 minutes)</h3>
            </div>
            <p className="text-foreground/80">
              Everyone works silently to brainstorm problems and frustrations, writing them on anonymous digital sticky notes. No discussion or explanation - just pure brain dump with a visible timer. From a 5-person team, we typically see 15-25 sticky notes emerge, with quiet team members contributing as much as vocal ones.
            </p>

      <AskAnnaCallout />

          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">2</span>
              <h3 className="text-lg font-semibold">Clustering (10 minutes)</h3>
            </div>
            <p className="text-foreground/80">
              The team groups similar problems together to identify patterns and themes, then names each cluster. This remains mostly silent work with minimal discussion. Individual issues transform into system problems, patterns emerge that weren't visible in isolation.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">3</span>
              <h3 className="text-lg font-semibold">Solution Brainstorming (15 minutes)</h3>
            </div>
            <p className="text-foreground/80">
              For each problem cluster, the team brainstorms potential solutions, focusing on actionable items rather than perfect solutions. No criticism during ideation - just option generation through a mix of individual and group work.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">4</span>
              <h3 className="text-lg font-semibold">Voting & Prioritization (10 minutes)</h3>
            </div>
            <p className="text-foreground/80">
              Team members vote on the most important problem clusters to address, selecting the top 3-5 issues for action. Everyone's vote counts equally in this democratic process. Clear team priorities emerge, sometimes with surprising results.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">5</span>
              <h3 className="text-lg font-semibold">Action Planning (10 minutes)</h3>
            </div>
            <p className="text-foreground/80">
              For top-voted clusters, the team defines specific next steps with clear ownership and timelines, focusing on what they can control and influence.
            </p>
            <p className="mt-3 text-sm bg-muted/50 p-3 rounded">
              <strong>Example:</strong> "Environment Issues: Set up daily staging reset script. Owner: Backend developer. Timeline: This week. Follow-up: Check status in next weekly sync."
            </p>
          </div>
        </div>

        <p>
          Notice how actions are specific, owned, and have follow-up dates - no vague "communicate better" action items that nobody remembers or acts on.
        </p>

        <h3 className="text-lg font-medium mb-2 mt-8 text-foreground">Tool Recommendation</h3>
        <p>We were using Mural for Lightning Jams because it had:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Built-in Lightning Jam templates</li>
          <li>Anonymous sticky notes</li>
          <li>Timer functionality</li>
          <li>Voting features</li>
          <li>Good mobile support</li>
        </ul>
        <p>The investment in a proper tool pays off in meeting effectiveness.</p>
    </>
  );
};

export default RemoteRetrosChapter;
