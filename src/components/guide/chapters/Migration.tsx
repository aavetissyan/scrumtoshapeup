import AskAnnaCallout from "../AskAnnaCallout";
import ComparisonTable from "../ComparisonTable";

const MigrationChapter = () => {
  return (
    <>
<p className="text-lg text-muted-foreground mb-8">
          Our Context-Specific Journey - Our transition from Scrum to Shape Up and what we learned.
        </p>

        <h2 id="why-we-changed" className="text-xl font-semibold mb-3 mt-8 text-foreground scroll-mt-8">Why We Considered Making a Change</h2>
        <p>
          Before diving into our transition story, let me be clear: <strong>Scrum isn't broken</strong>. In fact, Scrum is an excellent approach, especially for new teams working together. It has clear, well-documented events that help teams develop habits, build collaboration culture, and create a deliverables mindset.
        </p>
        <p>
          However, every methodology works best in specific contexts. Our situation had evolved to a point where Scrum's strengths weren't addressing our particular challenges.
        </p>

        <h2 id="our-context" className="text-xl font-semibold mb-3 mt-8 text-foreground scroll-mt-8">Our Specific Context</h2>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Product Reality</h3>
        <p>
          We had a 3-year-old e-sports startup product with some success, but not the breakthrough we were aiming for. We were still searching for our market niche and defining our value proposition. This meant we needed to experiment frequently and avoid over-investing in unproven ideas.
        </p>
        <p><strong>Challenge:</strong> Traditional sprint commitments made it difficult to adjust course quickly when experiments didn't yield expected results.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Distributed Team Challenge</h3>
        <p>Our team was spread across continents:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Product owner and business team in the US</li>
          <li>Tech team in Armenia</li>
          <li>8-hour time difference</li>
          <li>Cultural communication differences</li>
        </ul>
        <p><strong>Challenge:</strong> Business context behind user stories often got lost in translation across different teams. The tech team understood what to build but not always why, which limited their ability to contribute to problem-solving.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Scope Commitment Problem</h3>
        <p>We encountered a fundamental issue: every Sprint in Scrum is essentially a mini-waterfall project.</p>
        <p>Teams commit to specific scope based on initial estimations during sprint planning. When estimations prove inaccurate - which happens frequently in complex work - teams face a difficult choice: cut scope, extend timelines, or accumulate technical debt.</p>
        <p>Our cycle looked like this:</p>
        <ol className="list-decimal pl-6 space-y-2 mb-4">
          <li>Grooming meetings with story point estimates</li>
          <li>Sprint planning with detailed acceptance criteria</li>
          <li>Commitment to exact scope</li>
          <li>Stress when reality didn't match estimates</li>
          <li>Scope negotiations or deadline pressure</li>
        </ol>
        <p><strong>Challenge:</strong> We needed flexibility to discover better solutions during implementation, not just execute predetermined requirements.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Planning Overhead</h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Quarterly planning sessions that became obsolete within weeks</li>
          <li>Massive backlog (300+ items) requiring constant grooming</li>
          <li>Stakeholder requests interrupting sprint focus</li>
        </ul>
        <p><strong>Challenge:</strong> Much of our process time wasn't adding real value - we were maintaining plans that quickly became outdated and grooming backlogs we'd never reach.</p>

        <h2 id="why-shape-up-matched" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Why Shape Up Matched Our Needs</h2>
        <p>After discovering Shape Up through Ryan Singer's free book, we realized it addressed our specific pain points:</p>

        <ol className="list-decimal pl-6 space-y-4 my-6">
          <li>
            <strong>Experimentation-Friendly Approach</strong><br />
            Shape Up asks "How much time is this worth?" instead of "How long will this take?"<br />
            <em>Our Need:</em> Limit investment in unproven ideas<br />
            <em>Shape Up Solution:</em> Appetite setting with circuit breakers - when you hit your time budget, you stop and evaluate
          </li>
          <li>
            <strong>Better Distributed Collaboration</strong><br />
            <em>Our Need:</em> Keep business context intact across different teams<br />
            <em>Shape Up Solution:</em> Shaper teams with tech representation + comprehensive pitch documents that preserve context
          </li>
          <li>
            <strong>Scope Flexibility Within Time Constraints</strong><br />
            <em>Our Need:</em> Freedom to discover better solutions during implementation<br />
            <em>Shape Up Solution:</em> Fixed time, flexible scope approach - teams can adapt the solution to stay within appetite
          </li>
          <li>
            <strong>Reduced Planning Overhead</strong><br />
            <em>Our Need:</em> Less ceremony, more building<br />
            <em>Shape Up Solution:</em> 6-week cycles with minimal meetings, no backlog maintenance
          </li>
          <li>
            <strong>Strategic Decision Making</strong><br />
            <em>Our Need:</em> Better stakeholder request management<br />
            <em>Shape Up Solution:</em> Betting table process - ideas compete fresh each cycle based on current priorities
          </li>
        </ol>

        <h2 id="when-scrum-makes-sense" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">When Scrum Still Makes Sense</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>New teams need structure to develop collaboration habits</li>
          <li>Fixed scope requirements exist (regulatory, contractual)</li>
          <li>Regular delivery rhythm is more important than optimal solutions</li>
          <li>Client services where external stakeholders expect sprint-based updates</li>
          <li>Maintenance-heavy work with lots of small, predictable tasks</li>
        </ul>

        <h2 id="rigid-implementation" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">The Real Problem Isn't Scrum - It's Rigid Implementation</h2>
        <p>
          Many teams experience "Scrum fatigue" not because the methodology is fundamentally flawed, but because it's often implemented dogmatically without understanding the principles behind each practice.
        </p>

      <AskAnnaCallout />

        <p>
          Some Scrum Masters apply rules strictly without considering team needs, or discourage team members from participating in product thinking. This creates the "heavy process" feeling that gives Scrum a bad reputation.
        </p>
        <p>
          <strong>The solution isn't necessarily switching methodologies - it's being thoughtful about how you implement any framework.</strong>
        </p>

        <h2 id="transition-philosophy" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Our Transition Philosophy</h2>
        <p>We didn't abandon everything from Scrum. We kept:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Daily standups during the transition phase with a shifted focus for solutions discussion</li>
          <li>Retrospectives (improved with Lightning Jam method)</li>
          <li>Demos and stakeholder reviews</li>
          <li>JIRA for task management</li>
        </ul>
        <p><strong>The key insight:</strong> We adapted the methodology to our context rather than forcing our context to fit the methodology.</p>

        <h2 id="transition-story" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Our Real-World Transition Story</h2>
        
        <h3 className="text-lg font-medium mb-3 mt-6 text-foreground">What We Changed</h3>
        
        <p><strong>1. Team Structure Changes</strong></p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Created a "Shaper" team: Product Owner + CTO + UX Designer</li>
          <li>Defined "Builder" teams: Dynamic groups formed per project</li>
          <li>Eliminated separate "tech team OKRs": Everyone works toward product goals</li>
        </ul>

        <p><strong>2. Planning Transformation</strong></p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Replaced grooming sessions with shaping sessions</li>
          <li>Introduced 4-week cycles with 1-week cool-down (shorter than Shape Up's standard 6+2)</li>
          <li>Created betting table meetings for cycle decision-making</li>
        </ul>

        <p><strong>3. Tool Adaptations</strong></p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>JIRA for building phase: One Epic per shaped project</li>
          <li>Slite for pitch documentation</li>
          <li>Slack for idea collection and async coordination</li>
          <li>Removed story points, focused on appetite tracking</li>
        </ul>

        <p><strong>4. Mindset Shifts</strong></p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>From "deliver features" to "solve problems"</li>
          <li>From "estimate accurately" to "work within appetite"</li>
          <li>From "commit to scope" to "commit to time"</li>
          <li>From "maintain backlog" to "bet fresh each cycle"</li>
        </ul>

        <h3 className="text-lg font-medium mb-3 mt-8 text-foreground">Results After Our First Cycle</h3>

        <p><strong>Team Dynamics:</strong></p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Developers engaged more deeply in problem-solving</li>
          <li>Eliminated estimation debates and scope negotiations</li>
          <li>Initial stress from increased responsibility for product decisions and uncertainty about newfound freedom</li>
        </ul>

        <p><strong>Stakeholder Relationships:</strong></p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Business started thinking in problems worth solving</li>
          <li>Strategic conversations about value replaced tactical feature requests</li>
          <li>Clear expectations about delivery timeframes</li>
        </ul>

        <p><strong>Product Outcomes:</strong></p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Shipped meaningful solutions instead of feature checklists</li>
          <li>Quality improved through iterative problem-solving</li>
          <li>Appetite boundaries prevented scope creep</li>
        </ul>

        <h2 id="decision-framework" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Decision Framework: Which Methodology Fits Your Situation?</h2>

        <p><strong>Choose Scrum When You Have:</strong></p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>New teams needing structured collaboration</li>
          <li>Fixed scope requirements (regulatory/contractual)</li>
          <li>Client services with sprint-based expectations</li>
          <li>Maintenance-heavy work with predictable tasks</li>
          <li>Stakeholders preferring shorter feedback cycles</li>
        </ul>

        <p><strong>Choose Shape Up When You Have:</strong></p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Experienced teams comfortable with ambiguity</li>
          <li>Product development requiring creative problem-solving</li>
          <li>Need for learning over predictability</li>
          <li>Distributed teams requiring async collaboration</li>
          <li>Stakeholder buy-in for experimental approaches</li>
        </ul>

        <p className="bg-muted/50 p-4 rounded-lg border border-border mt-6">
          <strong>The Key Insight:</strong> Scrum optimizes for predictability. Shape Up optimizes for outcomes. Both can work excellently. The question is which matches your team's current context and challenges.
        </p>

        <h2 id="methodology-comparison" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Methodology Comparison</h2>
        <ComparisonTable
          rows={[
            { aspect: "Time Horizon", scrum: "2-week sprints", shapeUp: "4-6 week cycles", whyMatters: "Longer periods enable deep work" },
            { aspect: "Commitment Type", scrum: "Scope commitment", shapeUp: "Time commitment", whyMatters: "Time limits eliminate scope negotiation" },
            { aspect: "Planning Frequency", scrum: "Every 2 weeks", shapeUp: "Every 4-6 weeks", whyMatters: "Less overhead, more building" },
            { aspect: "Estimation Method", scrum: "Story points/hours", shapeUp: "Appetite (time budget)", whyMatters: "Appetite drives creativity within constraints" },
            { aspect: "Scope Management", scrum: "Fixed per sprint", shapeUp: "Flexible within appetite", whyMatters: "Teams can adapt solutions" },
            { aspect: "Team Formation", scrum: "Stable scrum teams", shapeUp: "Dynamic project teams", whyMatters: "Right-sized teams per problem" },
            { aspect: "Backlog Management", scrum: "Maintained backlog", shapeUp: "No backlog", whyMatters: "Forces real prioritization" },
          ]}
          showWhyMatters
        />
    </>
  );
};

export default MigrationChapter;
