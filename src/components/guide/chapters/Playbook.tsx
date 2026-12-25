import AskAnnaCallout from "../AskAnnaCallout";

const PlaybookChapter = () => {
  return (
    <>
<p className="text-lg text-muted-foreground mb-8">
          Practical timeline and frameworks for your transition.
        </p>

        <h2 className="text-xl font-semibold mb-3 mt-8 text-foreground">Transitioning to Shape Up: A Realistic Timeline</h2>
        <p>
          Transitioning methodologies requires careful planning and realistic expectations. You cannot change everything overnight - attempting to do so typically creates more confusion than improvement. Based on our experience, here's a practical timeline that actually works.
        </p>

        <h2 id="days-1-30" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Days 1-30: Foundation Building</h2>
        <p>The first month focuses on education and preparation. Your team needs to understand Shape Up principles before attempting to implement them.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 1-2: Education and Buy-In</h3>
        <p>
          Start by reading the Shape Up book yourself (available free at basecamp.com/shapeup). Share key concepts with your team through discussions rather than mandating reading. Schedule a Shape Up overview session where you present the core concepts and how they might address your current challenges.
        </p>
        <p>Don't position this as abandoning your current process but as exploring alternatives that might better fit your needs.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 3: Team Formation and Tool Setup</h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Identify your Shaper team - typically a Product Manager, CTO or senior technical lead, and UX Designer</li>
          <li>Set up your documentation tools (Slite, Notion, or any collaborative platform)</li>
          <li>Create an idea collection channel in your communication platform</li>
          <li>Define your initial cycle length - we started with 4 weeks building plus 1 week cool-down</li>
        </ul>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 4: First Pitch Development</h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Choose a well-understood problem for your first pitch - not your most complex challenge</li>
          <li>Write the pitch using the template provided</li>
          <li>Get feedback from your Shaper team and iterate</li>
          <li>Prepare to present this at your first betting table discussion</li>
        </ul>

        <h2 id="days-31-60" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Days 31-60: First Cycle Execution</h2>
        <p>The second month involves running your first actual Shape Up cycle. This is where theory meets reality.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 5: Cycle Kickoff</h3>
        <p>
          Form your first build team, keeping it small - 2 to 4 people maximum. Clearly communicate that this is an experiment and that you'll adjust based on what you learn. Set expectations about the new approach: daily standups will continue but with shifted focus toward problem-solving.
        </p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 6-8: Building Phase</h3>
        <p>During the build, you'll notice significant differences from sprint-based work:</p>

      <AskAnnaCallout />

        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>No sprint ceremonies interrupting flow</li>
          <li>Teams have flexibility to adjust scope while respecting the appetite boundary</li>
          <li>Urgent requests wait for the cool-down period unless they're true emergencies</li>
          <li>Track progress through problem-solving stages rather than task completion percentages</li>
        </ul>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 9: Cool-Down Period</h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Handle small requests that accumulated during building</li>
          <li>Fix bugs and clean up technical debt</li>
          <li>Prepare for the next cycle</li>
          <li>Schedule technical meetups or knowledge-sharing sessions</li>
          <li>Document what worked and what didn't</li>
        </ul>

        <h2 id="days-61-90" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Days 61-90: Optimization and Scaling</h2>
        <p>The third month focuses on refining your process based on real experience.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 10: Comprehensive Retrospective</h3>
        <p>
          Conduct a thorough retrospective of your first cycle using the Lightning Jam method. Document specific challenges and successes. Adjust your process based on team feedback - don't be rigid about following Shape Up exactly as written.
        </p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 11-12: Process Refinement</h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Refine your pitch template based on what you learned</li>
          <li>Adjust your betting table process and decision criteria</li>
          <li>Train additional Shapers if needed</li>
          <li>Document your customized Shape Up process so new team members can understand your approach</li>
        </ul>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 13: Scaling Considerations</h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Evaluate whether you're ready for multiple concurrent projects</li>
          <li>Consider whether additional teams could adopt this approach</li>
          <li>Plan how to educate stakeholders about the new process</li>
          <li>Create onboarding documentation for future team members</li>
        </ul>

        <h2 id="pitch-template" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">The Shape Up Pitch Template</h2>
        <p>A good pitch answers fundamental questions about the work to be done. Here's the template we refined through dozens of pitches:</p>

        <div className="bg-card border border-border rounded-lg p-6 my-6 space-y-6">
          <div>
            <h3 className="font-semibold text-primary mb-2">Problem Statement</h3>
            <p className="text-sm text-foreground/80">
              Describe the specific user or business problem you're solving. Include context about why this matters now - what's changed that makes this a priority? Identify who's affected and how the problem impacts them.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-2">Appetite</h3>
            <p className="text-sm text-foreground/80">
              Define how much time this problem is worth to the business. Be specific: "4 weeks" not "a medium-sized project." Include team size and roles needed. Consider opportunity cost - what else could you build with this time?
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-2">Solution Approach</h3>
            <p className="text-sm text-foreground/80">
              Provide broad strokes of how you'll solve the problem without detailed specifications. Outline the core user flow and key components needed. Include a high-level technical approach that demonstrates feasibility.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-2">Rabbit Holes</h3>
            <p className="text-sm text-foreground/80">
              Explicitly identify complexity that could derail the project. List tempting features or optimizations you won't pursue. Define clear boundaries about what's out of scope. This section prevents scope creep during building.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-2">Success Metrics</h3>
            <p className="text-sm text-foreground/80">
              Define how you'll know the solution worked. Include both user behavior metrics and business metrics. Set realistic baselines and target improvements.
            </p>
          </div>
        </div>
    </>
  );
};

export default PlaybookChapter;
