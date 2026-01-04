import GuideSection from "./GuideSection";
import ComparisonTable from "./ComparisonTable";
import Blockquote from "./Blockquote";
import SocialShare from "./SocialShare";

const GuideContent = () => {
  return (
    <article className="prose-guide">
      {/* Hero Section */}
      <header id="introduction" className="mb-16 scroll-mt-8">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
          From Scrum to Shape Up: Real-World Insights for Distributed Teams
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-light mb-6">
          A practical guide by Anna Avetisyan
        </p>
        <p className="text-base text-foreground/70 border-l-2 border-primary/30 pl-4">
          Battle-tested insights from the trenches by a PM who actually made the transition work
        </p>
      </header>

      {/* Introduction */}
      <section className="mb-16">
        <p>
          When we started our Shape Up transition, we weren&apos;t looking for a new methodology just to shake things up. We were a distributed team struggling with specific, persistent problems that our current Scrum implementation wasn&apos;t solving despite our continuous adaptations.
        </p>
        <p>
          We had always been mindful about adapting methodologies to our needs rather than following them blindly. We tried various approaches and adjusted them to our context. But we kept hitting the same walls: business context got lost between different teams, quarterly plans became obsolete within weeks, and the development process had become more about delivering features than solving user problems.
        </p>
        <p>
          This guide documents what we learned transitioning from Scrum to Shape Up. We discovered that the real transformation wasn&apos;t about the methodology itself—it was about finding principles that helped our team shift from feature delivery to problem-solving. Shape Up happened to be the catalyst that worked for our context, but the lessons we learned apply regardless of what framework you use.
        </p>
        <p>
          What we found most valuable wasn&apos;t following Shape Up perfectly, but understanding which problems we were actually trying to solve and adapting our approach accordingly. We kept what worked from Scrum, adopted what we needed from Shape Up, and discovered communication and bug management strategies that transformed how we work together.
        </p>
        <p>
          This guide shares those discoveries—not as prescriptions, but as experiences that might help if you&apos;re facing similar challenges.
        </p>
      </section>

      {/* Shape Up 101 */}
      <GuideSection id="shape-up-101" title="Shape Up 101: What You Need to Know" level={1}>
        <p className="text-lg text-muted-foreground mb-8">
          If you're unfamiliar with Shape Up, here's what you need to understand before reading about our experience.
        </p>

        <h3 className="text-xl font-semibold mb-3 mt-8 text-foreground">What IS Shape Up?</h3>
        <p>
          Shape Up is a product development methodology created by Ryan Singer and the team at Basecamp. They developed it after years of struggling with traditional approaches and published it as a free book in 2019.
        </p>
        <p>
          <strong>The core philosophy:</strong> Instead of asking "How long will this take?" ask "How much time is this worth?"
        </p>
        <p>
          Think of it as budget-based planning. Traditional methods try to estimate the cost of a predefined scope. Shape Up sets a time budget and asks what's the best solution we can create within that constraint.
        </p>

        <h3 className="text-xl font-semibold mb-3 mt-8 text-foreground">Key Shape Up Concepts</h3>
        
        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Appetite</h4>
        <p>
          Appetite = How much time you're willing to spend on something, not how much time you think it will take.
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li><strong>Traditional approach:</strong> "This feature will probably take 4 sprints"</li>
          <li><strong>Shape Up approach:</strong> "This feature is worth 6 weeks of our time, maximum"</li>
        </ul>
        <p>When you hit your appetite limit, you stop. No extensions. This forces creative problem-solving within constraints.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Cycles</h4>
        <p>Shape Up works in 6-week cycles (not 2-week sprints). Each cycle has:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>6 weeks of building (uninterrupted work time)</li>
          <li>2 weeks of cool-down (bug fixes, exploration, planning)</li>
        </ul>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Shaping vs Building</h4>
        <p>
          <strong>Shaping</strong> = Figuring out what problem to solve and roughly how (done by senior team members who understand both business and technical constraints)
        </p>
        <p>
          <strong>Building</strong> = Actually implementing the solution (done by the development team)
        </p>
        <p>These happen separately. While one team builds, shapers prepare options for the next cycle.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Betting Table</h4>
        <p>Every 6 weeks, senior stakeholders meet to decide:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Which shaped work gets built next</li>
          <li>Which teams work on what</li>
          <li>What gets delayed or dropped</li>
        </ul>
        <p>It's called "betting" because you're placing bets on which problems are worth solving now.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Circuit Breaker</h4>
        <p>
          A hard time limit that prevents projects from dragging on forever. When you hit your appetite, you stop. This prevents the "90% done for 6 months" problem.
        </p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">No Backlogs</h4>
        <p>
          Shape Up doesn't maintain traditional product backlogs. Ideas compete fresh each cycle. If something isn't important enough to shape and bet on this cycle, it waits.
        </p>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">How Shape Up Differs from Scrum</h3>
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

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Common Problems with Traditional Approaches</h3>
        <p>Most teams experience these issues:</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Estimation Problem</h4>
        <p>We pretend we can accurately estimate complex, creative work. These estimates are frequently wrong, leading to stress and broken commitments.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Backlog Problem</h4>
        <p>Product backlogs grow infinitely. They become a dumping ground for ideas that never get implemented, yet the team keeps working on what actually matters regardless of what's in the backlog.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Sprint Problem</h4>
        <p>Two-week sprints can force teams to artificially break down meaningful work just to fit the time constraint, rather than letting teams deliver complete, coherent solutions.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Alignment Problem</h4>
        <p>Development teams often execute well within their sprints, but lack organizational alignment. Teams know what to build but not why, leading to feature factory mode rather than problem-solving mode.</p>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">What Shape Up Aims to Solve</h3>
        <p>Shape Up addresses these problems by:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Giving teams uninterrupted time for deep work</li>
          <li>Setting clear boundaries so work doesn't drag on</li>
          <li>Eliminating estimation guesswork by setting appetite upfront</li>
          <li>Focusing on outcomes rather than outputs</li>
          <li>Reducing meetings through asynchronous work</li>
        </ul>
      </GuideSection>

      {/* Part I: The Great Migration */}
      <GuideSection id="part-1-migration" title="Part I: The Great Migration" level={1}>
        <p className="text-lg text-muted-foreground mb-8">
          Our Context-Specific Journey — Our transition from Scrum to Shape Up and what we learned.
        </p>

        <h3 className="text-xl font-semibold mb-3 mt-8 text-foreground">Why We Considered Making a Change</h3>
        <p>
          Before diving into our transition story, let me be clear: <strong>Scrum isn't broken</strong>. In fact, Scrum is an excellent approach, especially for new teams working together. It has clear, well-documented events that help teams develop habits, build collaboration culture, and create a deliverables mindset.
        </p>
        <p>
          However, every methodology works best in specific contexts. Our situation had evolved to a point where Scrum's strengths weren't addressing our particular challenges.
        </p>

        <h3 className="text-xl font-semibold mb-3 mt-8 text-foreground">Our Specific Context</h3>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Product Reality</h4>
        <p>
          We had a 3-year-old e-sports startup product with some success, but not the breakthrough we were aiming for. We were still searching for our market niche and defining our value proposition. This meant we needed to experiment frequently and avoid over-investing in unproven ideas.
        </p>
        <p><strong>Challenge:</strong> Traditional sprint commitments made it difficult to adjust course quickly when experiments didn't yield expected results.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Distributed Team Challenge</h4>
        <p>Our team was spread across continents:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Product owner and business team in the US</li>
          <li>Tech team in Armenia</li>
          <li>8-hour time difference</li>
          <li>Cultural communication differences</li>
        </ul>
        <p><strong>Challenge:</strong> Business context behind user stories often got lost in translation across different teams. The tech team understood what to build but not always why, which limited their ability to contribute to problem-solving.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Scope Commitment Problem</h4>
        <p>We encountered a fundamental issue: every Sprint in Scrum is essentially a mini-waterfall project.</p>
        <p>Teams commit to specific scope based on initial estimations during sprint planning. When estimations prove inaccurate—which happens frequently in complex work—teams face a difficult choice: cut scope, extend timelines, or accumulate technical debt.</p>
        <p>Our cycle looked like this:</p>
        <ol className="list-decimal pl-6 space-y-2 mb-4">
          <li>Grooming meetings with story point estimates</li>
          <li>Sprint planning with detailed acceptance criteria</li>
          <li>Commitment to exact scope</li>
          <li>Stress when reality didn't match estimates</li>
          <li>Scope negotiations or deadline pressure</li>
        </ol>
        <p><strong>Challenge:</strong> We needed flexibility to discover better solutions during implementation, not just execute predetermined requirements.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Planning Overhead</h4>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Quarterly planning sessions that became obsolete within weeks</li>
          <li>Massive backlog (300+ items) requiring constant grooming</li>
          <li>Stakeholder requests interrupting sprint focus</li>
        </ul>
        <p><strong>Challenge:</strong> Much of our process time wasn't adding real value—we were maintaining plans that quickly became outdated and grooming backlogs we'd never reach.</p>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Why Shape Up Matched Our Needs</h3>
        <p>After discovering Shape Up through Ryan Singer's free book, we realized it addressed our specific pain points:</p>

        <ol className="list-decimal pl-6 space-y-4 my-6">
          <li>
            <strong>Experimentation-Friendly Approach</strong><br />
            Shape Up asks "How much time is this worth?" instead of "How long will this take?"<br />
            <em>Our Need:</em> Limit investment in unproven ideas<br />
            <em>Shape Up Solution:</em> Appetite setting with circuit breakers—when you hit your time budget, you stop and evaluate
          </li>
          <li>
            <strong>Better Distributed Collaboration</strong><br />
            <em>Our Need:</em> Keep business context intact across different teams<br />
            <em>Shape Up Solution:</em> Shaper teams with tech representation + comprehensive pitch documents that preserve context
          </li>
          <li>
            <strong>Scope Flexibility Within Time Constraints</strong><br />
            <em>Our Need:</em> Freedom to discover better solutions during implementation<br />
            <em>Shape Up Solution:</em> Fixed time, flexible scope approach—teams can adapt the solution to stay within appetite
          </li>
          <li>
            <strong>Reduced Planning Overhead</strong><br />
            <em>Our Need:</em> Less ceremony, more building<br />
            <em>Shape Up Solution:</em> 6-week cycles with minimal meetings, no backlog maintenance
          </li>
          <li>
            <strong>Strategic Decision Making</strong><br />
            <em>Our Need:</em> Better stakeholder request management<br />
            <em>Shape Up Solution:</em> Betting table process—ideas compete fresh each cycle based on current priorities
          </li>
        </ol>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">When Scrum Still Makes Sense</h3>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>New teams need structure to develop collaboration habits</li>
          <li>Fixed scope requirements exist (regulatory, contractual)</li>
          <li>Regular delivery rhythm is more important than optimal solutions</li>
          <li>Client services where external stakeholders expect sprint-based updates</li>
          <li>Maintenance-heavy work with lots of small, predictable tasks</li>
        </ul>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">The Real Problem Isn't Scrum — It's Rigid Implementation</h3>
        <p>
          Many teams experience "Scrum fatigue" not because the methodology is fundamentally flawed, but because it's often implemented dogmatically without understanding the principles behind each practice.
        </p>
        <p>
          Some Scrum Masters apply rules strictly without considering team needs, or discourage team members from participating in product thinking. This creates the "heavy process" feeling that gives Scrum a bad reputation.
        </p>
        <p>
          <strong>The solution isn't necessarily switching methodologies—it's being thoughtful about how you implement any framework.</strong>
        </p>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Our Transition Philosophy</h3>
        <p>We didn't abandon everything from Scrum. We kept:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Daily standups during the transition phase with a shifted focus for solutions discussion</li>
          <li>Retrospectives (improved with Lightning Jam method)</li>
          <li>Demos and stakeholder reviews</li>
          <li>JIRA for task management</li>
        </ul>
        <p><strong>The key insight:</strong> We adapted the methodology to our context rather than forcing our context to fit the methodology.</p>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Our Real-World Transition Story</h3>
        
        <h4 className="text-lg font-medium mb-3 mt-6 text-foreground">What We Changed</h4>
        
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

        <h4 className="text-lg font-medium mb-3 mt-8 text-foreground">Results After Our First Cycle</h4>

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

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Decision Framework: Which Methodology Fits Your Situation?</h3>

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

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Methodology Comparison</h3>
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
      </GuideSection>

      {/* Part II: Communication */}
      <GuideSection id="part-2-communication" title="Part II: Communication That Actually Works" level={1}>
        <p className="text-lg text-muted-foreground mb-8">
          One of the most valuable discoveries in our Shape Up transition wasn't about project management—it was about communication. When you streamline processes and reduce ceremony, strong communication patterns become even more critical for team success.
        </p>

        <h3 className="text-xl font-semibold mb-3 mt-8 text-foreground">The Mindset That Changes Team Dynamics</h3>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Core Principle</h4>
        <p>
          When someone appears frustrated or difficult in team interactions, they're almost always responding to the situation, not attacking you personally.
        </p>
        <p>This distinction fundamentally changes how we interpret team dynamics:</p>

        <div className="overflow-x-auto my-6 rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="text-left font-semibold py-3 px-4 border-b border-border">Scenario</th>
                <th className="text-left font-semibold py-3 px-4 border-b border-border">Traditional Interpretation</th>
                <th className="text-left font-semibold py-3 px-4 border-b border-border">Better Interpretation</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-muted/50">
                <td className="py-3 px-4 border-b border-border">Developer pushes back on a requirement</td>
                <td className="py-3 px-4 border-b border-border text-foreground/70">They're being difficult</td>
                <td className="py-3 px-4 border-b border-border text-foreground/70">They're stress-testing the solution for quality</td>
              </tr>
              <tr className="hover:bg-muted/50">
                <td className="py-3 px-4 border-b border-border">Stakeholder changes priorities</td>
                <td className="py-3 px-4 border-b border-border text-foreground/70">They don't respect our work</td>
                <td className="py-3 px-4 border-b border-border text-foreground/70">They're responding to new market information</td>
              </tr>
              <tr className="hover:bg-muted/50">
                <td className="py-3 px-4 border-b border-border">QA finds issues</td>
                <td className="py-3 px-4 border-b border-border text-foreground/70">They're criticizing my code</td>
                <td className="py-3 px-4 border-b border-border text-foreground/70">They're improving the product before users see it</td>
              </tr>
              <tr className="hover:bg-muted/50">
                <td className="py-3 px-4 border-b border-border">Design gets feedback</td>
                <td className="py-3 px-4 border-b border-border text-foreground/70">They don't like my work</td>
                <td className="py-3 px-4 border-b border-border text-foreground/70">The team is collaborating to find the best solution</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Impact of This Mindset</h4>
        <p>When teams adopt this perspective:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Feedback becomes problem-solving input</li>
          <li>Conflicts stay focused on solutions</li>
          <li>Team members stay curious and collaborative</li>
          <li>Decisions become analytical rather than emotional</li>
        </ul>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Separating Person from Role</h4>
        <p>Feedback often reflects the role or situation someone is in, not their personal opinion of you. This principle applies directly to team dynamics:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>When someone questions your approach → They're fulfilling their responsibility to ensure quality outcomes</li>
          <li>When someone changes course → They're managing new information and constraints</li>
          <li>When someone identifies problems → They're doing their job to catch issues early</li>
          <li>When someone says "not yet" → They're balancing competing priorities and resources</li>
        </ul>

        <p>Once teams adopt this perspective:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Technical discussions become more objective</li>
          <li>People share concerns earlier instead of avoiding conflict</li>
          <li>Feedback is welcomed rather than defended against</li>
          <li>Innovation increases because ideas aren't tied to ego</li>
        </ul>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">The Four-Part Message Structure</h3>
        <p>One of the biggest productivity drains in team communication is incomplete context that triggers endless clarification cycles.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">The Solution: Complete Context Upfront</h4>
        <p>Every request, question, or problem report benefits from including four elements:</p>

        <ol className="list-decimal pl-6 space-y-4 my-6 bg-muted/30 p-6 rounded-lg">
          <li><strong>MAIN ISSUE</strong> → What exactly needs attention?</li>
          <li><strong>CONTEXT</strong> → What led to this situation?</li>
          <li><strong>INVESTIGATION</strong> → What have you already tried?</li>
          <li><strong>REQUEST</strong> → What do you need from the recipient?</li>
        </ol>

        <p><strong>Less clear:</strong> "The checkout isn't working"</p>
        <p><strong>More clear:</strong> "Users can't complete checkout when using discount codes—they get stuck on the payment page"</p>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">11 Communication Principles That Enhance Any Team</h3>
        <p>These practices have proven valuable across different teams and methodologies. Each principle addresses a specific communication challenge and its impact on team dynamics.</p>

        <h4 className="text-lg font-medium mb-2 mt-8 text-foreground">Patterns That Create Friction</h4>

        <p><strong>1. Unclear Meeting Requests</strong></p>
        <p>"Quick call?" without agenda or context creates immediate anxiety and wastes preparation time. Recipients don't know if they need to prepare materials, make decisions, or simply listen. Always include the topic, expected outcome, and any prep work needed.</p>

        <p className="mt-4"><strong>2. Public First-Time Corrections</strong></p>
        <p>Addressing individual mistakes in group channels inhibits psychological safety and creates a culture of fear. Always address first-time issues privately, then discuss patterns with the team if they persist.</p>

        <p className="mt-4"><strong>3. Channel Inconsistency</strong></p>
        <p>Using multiple communication channels for the same topic fragments information and creates confusion. Establish and maintain clear channel purposes.</p>

        <p className="mt-4"><strong>4. Disruptive Late Arrivals</strong></p>
        <p>Joining calls late and immediately asking "What did I miss?" interrupts flow and forces the team to repeat information. Join quietly and catch up via chat or wait for natural breaks.</p>

        <p className="mt-4"><strong>5. Context-Free Questions</strong></p>
        <p>"Is this supposed to work like this?" without explaining what "this" is forces lengthy clarification cycles. Always provide complete context upfront.</p>

        <p className="mt-4"><strong>6. Meeting Multitasking</strong></p>
        <p>Checking email or coding during meetings signals divided attention and disrespect for others' time. Commit to full presence or decline the meeting.</p>

        <h4 className="text-lg font-medium mb-2 mt-8 text-foreground">Practices That Build Momentum</h4>

        <p><strong>7. Meeting Preparation</strong></p>
        <p>Including agenda and prep materials with meeting invitations transforms meeting effectiveness. Participants arrive ready to contribute, decisions happen faster, and meetings stay focused.</p>

        <p className="mt-4"><strong>8. Async-First Design</strong></p>
        <p>Structuring processes to minimize real-time coordination accommodates different time zones, working styles, and deep work needs. Reserve synchronous time for complex discussions that truly benefit from real-time interaction.</p>

        <p className="mt-4"><strong>9. Status Transparency</strong></p>
        <p>Using platform statuses to set availability expectations prevents interruption frustration and clarifies response times. Clear status messages also legitimize focus time and personal boundaries.</p>

        <p className="mt-4"><strong>10. Smart Escalation</strong></p>
        <p>Knowing when to move from text to voice prevents endless text chains and emotional misunderstandings. After three back-and-forth messages on the same topic, synchronous discussion usually resolves issues faster.</p>

        <p className="mt-4"><strong>11. Private Feedback First</strong></p>
        <p>Addressing issues one-on-one before involving the broader team builds trust and preserves dignity. This approach encourages honest dialogue, faster improvement, and stronger team relationships.</p>

        <h4 className="text-lg font-medium mb-2 mt-8 text-foreground">The Compound Effect</h4>
        <p>
          When teams adopt these principles together, the impact multiplies. Communication becomes more efficient, trust increases, and the team spends less time clarifying and more time building. These aren't just nice-to-have practices—they're the foundation of high-performing teams.
        </p>
        <p>
          The absence of even a few of these principles creates friction that compounds over time. Breaking this cycle requires deliberate practice of these principles until they become natural team habits.
        </p>
      </GuideSection>

      {/* Part III: Bug Philosophy */}
      <GuideSection id="part-3-bugs" title="Part III: The Bug Philosophy Revolution" level={1}>
        <p className="text-lg text-muted-foreground mb-8">
          If there's one thing that will transform your relationship with your development team, it's changing how you think about bugs. This might be the most important section in this entire guide.
        </p>

        <h3 className="text-xl font-semibold mb-3 mt-8 text-foreground">Confession Time</h3>
        <p>
          I used to get physically anxious every time someone reported a bug. My heart would race, my palms would sweat, and I'd immediately start thinking about whose "fault" it was.
        </p>
        <p>
          Then I realized something that changed everything: <strong>Bugs aren't always indicators of poor work quality.</strong>
        </p>
        <p>In fact, most bugs fall into categories that have nothing to do with competence:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li><strong>Legitimate Discovery:</strong> Edge cases that emerge when real users interact with the system in ways you didn't anticipate</li>
          <li><strong>Communication Gaps:</strong> Different understanding of requirements between team members</li>
          <li><strong>Environmental Issues:</strong> Problems that only occur in specific browsers, devices, or data conditions</li>
          <li><strong>Emergent Complexity:</strong> Interactions between system components that couldn't be predicted upfront</li>
          <li><strong>Changing Requirements:</strong> What was correct yesterday isn't correct today</li>
        </ul>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">The Two Types of Bugs Framework</h3>
        <p>Once I stopped taking bugs personally, I could think about them strategically. Here's the framework that transformed how our team handles bugs:</p>

        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-lg font-semibold mb-3 text-primary">Type 1: Current Iteration Bugs</h4>
            <p className="text-sm text-muted-foreground mb-4">Issues within the agreed scope of ongoing work</p>
            <p className="mb-3"><strong>Characteristics:</strong></p>
            <ul className="list-disc pl-5 space-y-1 text-sm mb-4">
              <li>Discovered during current development cycle</li>
              <li>Related to features team just built</li>
              <li>Within agreed-upon acceptance criteria</li>
              <li>Team has fresh context on the code</li>
            </ul>
            <p className="mb-3"><strong>How to Handle:</strong></p>
            <ul className="list-disc pl-5 space-y-1 text-sm mb-4">
              <li>Immediate investigation required</li>
              <li>Pause other current work if necessary</li>
              <li>Treat as process improvement opportunity</li>
              <li>High priority because team has context</li>
            </ul>
            <p className="text-sm bg-muted/50 p-3 rounded"><strong>Response:</strong> Drop everything and fix it. This represents a breakdown in our current process.</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-lg font-semibold mb-3 text-primary">Type 2: Production Legacy Bugs</h4>
            <p className="text-sm text-muted-foreground mb-4">Issues in existing, previously delivered features</p>
            <p className="mb-3"><strong>Characteristics:</strong></p>
            <ul className="list-disc pl-5 space-y-1 text-sm mb-4">
              <li>Discovered after feature completion</li>
              <li>Team may have limited context on original code</li>
              <li>Often edge cases or environmental issues</li>
              <li>May require archaeological investigation</li>
            </ul>
            <p className="mb-3"><strong>How to Handle:</strong></p>
            <ul className="list-disc pl-5 space-y-1 text-sm mb-4">
              <li>Treat like any other product backlog item</li>
              <li>Prioritize against new feature development</li>
              <li>Estimate effort like new work</li>
              <li>Consider if it's worth fixing vs workaround</li>
            </ul>
            <p className="text-sm bg-muted/50 p-3 rounded"><strong>Response:</strong> Add to product backlog. Is this worth two weeks of development time?</p>
          </div>
        </div>

        <Blockquote
          quote="You can't ship anything new if you have to fix the whole world first."
          author="Ryan Singer"
          source="Shape Up"
        />

        <p>This hit me like a lightning bolt. We were treating every bug as a crisis that had to be solved immediately, which meant we never had time for meaningful improvements.</p>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Strategic Bug Management That Actually Works</h3>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Key Principles for Strategic Bug Management</h4>

        <p className="mt-4"><strong>1. Bugs compete with features for development time</strong></p>
        <p>
          Every hour spent fixing bugs is an hour not spent building new features or improvements. Make this trade-off explicit in your planning:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Quantify the opportunity cost: "Fixing this bug will take 3 days. That's the same time needed for the new export feature 50 users requested."</li>
          <li>Include bugs in your betting table or planning sessions, not as automatic priorities.</li>
          <li>Ask: "Is fixing this bug more valuable than what we could build instead?"</li>
          <li>Track time spent on bugs vs. new development to make informed decisions.</li>
        </ul>

        <p className="mt-4"><strong>2. Consider impact and workarounds</strong></p>
        <p>Not all bugs deserve to be fixed. Evaluate each bug through multiple lenses:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li><strong>User impact:</strong> How many users are affected? How often does it occur?</li>
          <li><strong>Business impact:</strong> Does it affect revenue, reputation, or core functionality?</li>
          <li><strong>Workaround availability:</strong> Can users achieve their goal another way?</li>
          <li><strong>Support burden:</strong> How much time does customer support spend on this issue?</li>
        </ul>
        <p>A bug affecting 1% of users with a documented workaround might never justify the development time. A bug affecting 10% of users in a critical flow demands immediate attention.</p>

        <p className="mt-4"><strong>3. No blame, just information</strong></p>
        <p>Bugs are data points about your system, not failures of individuals:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li><strong>User behavior insights:</strong> Bugs show how real users interact with your product differently than expected.</li>
          <li><strong>System complexity indicators:</strong> Where bugs cluster reveals architectural weak points.</li>
          <li><strong>Process gaps:</strong> Recurring bug patterns highlight where your development process needs improvement.</li>
          <li><strong>Edge case discovery:</strong> Bugs reveal scenarios your team hadn't considered.</li>
        </ul>
        <p>Create a culture where bugs are discussed analytically: "This bug tells us users expect X to work with Y" rather than "Someone didn't test this properly."</p>

        <p className="mt-4"><strong>4. Perfect is the enemy of shipped</strong></p>
        <p>You cannot fix every bug and still deliver new value. Accept that shipped software will have known issues:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Maintain a "known issues" list that you consciously choose not to fix</li>
          <li>Set a quality bar: "We fix bugs that affect &gt;5% of users or block critical paths"</li>
          <li>Time-box bug fixing: "We spend 20% of our time on bugs, 80% on new development"</li>
          <li>Remember that users often prefer new features over perfect existing ones</li>
        </ul>
        <p><strong>The goal isn't bug-free software—it's software that delivers value despite its imperfections.</strong></p>

        <h4 className="text-lg font-medium mb-2 mt-8 text-foreground">The Decision Framework</h4>
        <p>When a bug is reported:</p>
        <ol className="list-decimal pl-6 space-y-2 mb-4">
          <li>Is it Type 1 or Type 2?</li>
          <li>How many users are affected?</li>
          <li>Is there a workaround?</li>
          <li>What's the business impact?</li>
          <li>What's the effort to fix?</li>
        </ol>
        <p>Based on these answers, decide whether to fix now, fix during cool-down, schedule for next cycle, or accept as a known limitation.</p>
      </GuideSection>

      {/* Part IV: Remote Retrospectives */}
      <GuideSection id="part-4-retrospectives" title="Part IV: Effective Remote Retrospectives" level={1}>
        <p className="text-lg text-muted-foreground mb-8">
          The Lightning Jam method that drives real change.
        </p>

        <h3 className="text-xl font-semibold mb-3 mt-8 text-foreground">The Problem with Traditional Retrospectives</h3>
        <p>
          Most retrospectives follow the familiar pattern of asking what went well, what didn't go well, and what action items emerge. While this structure seems logical, it consistently produces the same disappointing results.
        </p>
        <p>
          The format suffers from <strong>recency bias</strong>—teams only remember the last week's events while forgetting important patterns from earlier in the sprint. Vocal team members dominate the discussion while quieter members stay silent, even when they have valuable insights. The action items that emerge tend to be vague commitments like "communicate better" that nobody follows up on.
        </p>
        <p>
          Remote retrospectives amplify these challenges. Team members multitask during video calls, reducing engagement. Cultural differences and language barriers make some team members hesitant to speak up. Without non-verbal cues, facilitators can't read the room.
        </p>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Lightning Jam Sessions</h3>
        <p>
          We adopted Lightning Jam sessions from Design Sprint methodology, and they've transformed how our team runs retrospectives. The format combines individual and group work, ensuring everyone contributes regardless of communication style or seniority.
        </p>
        <p>
          <strong>The core innovation is simple:</strong> start with silent individual work before moving to group discussion. This approach eliminates the dominance of vocal team members and creates space for everyone to contribute equally. Ideas go on the board without names attached, removing ego and hierarchy from the discussion.
        </p>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">The 55-Minute Process</h3>

        <div className="space-y-6 my-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">1</span>
              <h4 className="text-lg font-semibold">Problem Identification (10 minutes)</h4>
            </div>
            <p className="text-foreground/80">
              Everyone works silently to brainstorm problems and frustrations, writing them on anonymous digital sticky notes. No discussion or explanation—just pure brain dump with a visible timer. From a 5-person team, we typically see 15-25 sticky notes emerge, with quiet team members contributing as much as vocal ones.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">2</span>
              <h4 className="text-lg font-semibold">Clustering (10 minutes)</h4>
            </div>
            <p className="text-foreground/80">
              The team groups similar problems together to identify patterns and themes, then names each cluster. This remains mostly silent work with minimal discussion. Individual issues transform into system problems, patterns emerge that weren't visible in isolation.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">3</span>
              <h4 className="text-lg font-semibold">Solution Brainstorming (15 minutes)</h4>
            </div>
            <p className="text-foreground/80">
              For each problem cluster, the team brainstorms potential solutions, focusing on actionable items rather than perfect solutions. No criticism during ideation—just option generation through a mix of individual and group work.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">4</span>
              <h4 className="text-lg font-semibold">Voting & Prioritization (10 minutes)</h4>
            </div>
            <p className="text-foreground/80">
              Team members vote on the most important problem clusters to address, selecting the top 3-5 issues for action. Everyone's vote counts equally in this democratic process. Clear team priorities emerge, sometimes with surprising results.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">5</span>
              <h4 className="text-lg font-semibold">Action Planning (10 minutes)</h4>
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
          Notice how actions are specific, owned, and have follow-up dates—no vague "communicate better" action items that nobody remembers or acts on.
        </p>

        <h4 className="text-lg font-medium mb-2 mt-8 text-foreground">Tool Recommendation</h4>
        <p>We were using Mural for Lightning Jams because it had:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Built-in Lightning Jam templates</li>
          <li>Anonymous sticky notes</li>
          <li>Timer functionality</li>
          <li>Voting features</li>
          <li>Good mobile support</li>
        </ul>
        <p>The investment in a proper tool pays off in meeting effectiveness.</p>
      </GuideSection>

      {/* Part V: Implementation Playbook */}
      <GuideSection id="part-5-playbook" title="Part V: Your Implementation Playbook" level={1}>
        <p className="text-lg text-muted-foreground mb-8">
          Practical timeline and frameworks for your transition.
        </p>

        <h3 className="text-xl font-semibold mb-3 mt-8 text-foreground">Transitioning to Shape Up: A Realistic Timeline</h3>
        <p>
          Transitioning methodologies requires careful planning and realistic expectations. You cannot change everything overnight—attempting to do so typically creates more confusion than improvement. Based on our experience, here's a practical timeline that actually works.
        </p>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Days 1-30: Foundation Building</h3>
        <p>The first month focuses on education and preparation. Your team needs to understand Shape Up principles before attempting to implement them.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 1-2: Education and Buy-In</h4>
        <p>
          Start by reading the Shape Up book yourself (available free at basecamp.com/shapeup). Share key concepts with your team through discussions rather than mandating reading. Schedule a Shape Up overview session where you present the core concepts and how they might address your current challenges.
        </p>
        <p>Don't position this as abandoning your current process but as exploring alternatives that might better fit your needs.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 3: Team Formation and Tool Setup</h4>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Identify your Shaper team—typically a Product Manager, CTO or senior technical lead, and UX Designer</li>
          <li>Set up your documentation tools (Slite, Notion, or any collaborative platform)</li>
          <li>Create an idea collection channel in your communication platform</li>
          <li>Define your initial cycle length—we started with 4 weeks building plus 1 week cool-down</li>
        </ul>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 4: First Pitch Development</h4>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Choose a well-understood problem for your first pitch—not your most complex challenge</li>
          <li>Write the pitch using the template provided</li>
          <li>Get feedback from your Shaper team and iterate</li>
          <li>Prepare to present this at your first betting table discussion</li>
        </ul>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Days 31-60: First Cycle Execution</h3>
        <p>The second month involves running your first actual Shape Up cycle. This is where theory meets reality.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 5: Cycle Kickoff</h4>
        <p>
          Form your first build team, keeping it small—2 to 4 people maximum. Clearly communicate that this is an experiment and that you'll adjust based on what you learn. Set expectations about the new approach: daily standups will continue but with shifted focus toward problem-solving.
        </p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 6-8: Building Phase</h4>
        <p>During the build, you'll notice significant differences from sprint-based work:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>No sprint ceremonies interrupting flow</li>
          <li>Teams have flexibility to adjust scope while respecting the appetite boundary</li>
          <li>Urgent requests wait for the cool-down period unless they're true emergencies</li>
          <li>Track progress through problem-solving stages rather than task completion percentages</li>
        </ul>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 9: Cool-Down Period</h4>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Handle small requests that accumulated during building</li>
          <li>Fix bugs and clean up technical debt</li>
          <li>Prepare for the next cycle</li>
          <li>Schedule technical meetups or knowledge-sharing sessions</li>
          <li>Document what worked and what didn't</li>
        </ul>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">Days 61-90: Optimization and Scaling</h3>
        <p>The third month focuses on refining your process based on real experience.</p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 10: Comprehensive Retrospective</h4>
        <p>
          Conduct a thorough retrospective of your first cycle using the Lightning Jam method. Document specific challenges and successes. Adjust your process based on team feedback—don't be rigid about following Shape Up exactly as written.
        </p>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 11-12: Process Refinement</h4>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Refine your pitch template based on what you learned</li>
          <li>Adjust your betting table process and decision criteria</li>
          <li>Train additional Shapers if needed</li>
          <li>Document your customized Shape Up process so new team members can understand your approach</li>
        </ul>

        <h4 className="text-lg font-medium mb-2 mt-6 text-foreground">Week 13: Scaling Considerations</h4>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Evaluate whether you're ready for multiple concurrent projects</li>
          <li>Consider whether additional teams could adopt this approach</li>
          <li>Plan how to educate stakeholders about the new process</li>
          <li>Create onboarding documentation for future team members</li>
        </ul>

        <h3 className="text-xl font-semibold mb-4 mt-10 text-foreground">The Shape Up Pitch Template</h3>
        <p>A good pitch answers fundamental questions about the work to be done. Here's the template we refined through dozens of pitches:</p>

        <div className="bg-card border border-border rounded-lg p-6 my-6 space-y-6">
          <div>
            <h4 className="font-semibold text-primary mb-2">Problem Statement</h4>
            <p className="text-sm text-foreground/80">
              Describe the specific user or business problem you're solving. Include context about why this matters now—what's changed that makes this a priority? Identify who's affected and how the problem impacts them.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-primary mb-2">Appetite</h4>
            <p className="text-sm text-foreground/80">
              Define how much time this problem is worth to the business. Be specific: "4 weeks" not "a medium-sized project." Include team size and roles needed. Consider opportunity cost—what else could you build with this time?
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-primary mb-2">Solution Approach</h4>
            <p className="text-sm text-foreground/80">
              Provide broad strokes of how you'll solve the problem without detailed specifications. Outline the core user flow and key components needed. Include a high-level technical approach that demonstrates feasibility.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-primary mb-2">Rabbit Holes</h4>
            <p className="text-sm text-foreground/80">
              Explicitly identify complexity that could derail the project. List tempting features or optimizations you won't pursue. Define clear boundaries about what's out of scope. This section prevents scope creep during building.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-primary mb-2">Success Metrics</h4>
            <p className="text-sm text-foreground/80">
              Define how you'll know the solution worked. Include both user behavior metrics and business metrics. Set realistic baselines and target improvements.
            </p>
          </div>
        </div>
      </GuideSection>

      {/* Conclusion */}
      <GuideSection id="conclusion" title="Conclusion" level={1}>
        <p>
          The journey from Scrum to Shape Up taught us something fundamental: <strong>the best methodology is the one that solves your specific problems</strong>.
        </p>
        <p>
          We didn't abandon Scrum because it was broken—we evolved our approach because our context demanded it. The principles we discovered along the way—strategic bug management, effective communication patterns, and meaningful retrospectives—would have improved our work regardless of the project management framework we used.
        </p>
        <p>
          If you're considering a similar transition, remember:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>Start with problems, not solutions.</strong> Understand what's not working before reaching for a new methodology.</li>
          <li><strong>Adapt, don't adopt blindly.</strong> Take what works from any framework and make it your own.</li>
          <li><strong>Invest in communication.</strong> The best process can't overcome poor communication habits.</li>
          <li><strong>Embrace imperfection.</strong> Perfect is the enemy of shipped—and of learning.</li>
          <li><strong>Make transitions gradual.</strong> Change too much too fast and you won't know what's working.</li>
        </ul>
        <p>
          This guide represents our experience—not a prescription. Your context is unique, your challenges are specific, and your solutions should be tailored accordingly.
        </p>
        <p className="text-lg font-medium text-foreground mt-8">
          The goal isn't to follow Shape Up perfectly or any other methodology. The goal is to find the approach that helps your team do their best work.
        </p>
        <p className="mt-6 text-muted-foreground">
          Good luck on your journey.
        </p>
      </GuideSection>

      <SocialShare />
    </article>
  );
};

export default GuideContent;