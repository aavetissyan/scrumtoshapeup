import AskAnnaCallout from "../AskAnnaCallout";

const CommunicationChapter = () => {
  return (
    <>
<p className="text-lg text-muted-foreground mb-8">
          One of the most valuable discoveries in our Shape Up transition wasn't about project management - it was about communication. When you streamline processes and reduce ceremony, strong communication patterns become even more critical for team success.
        </p>

        <h2 id="mindset" className="text-xl font-semibold mb-3 mt-8 text-foreground scroll-mt-8">The Mindset That Changes Team Dynamics</h2>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Core Principle</h3>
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

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Impact of This Mindset</h3>
        <p>When teams adopt this perspective:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Feedback becomes problem-solving input</li>
          <li>Conflicts stay focused on solutions</li>
          <li>Team members stay curious and collaborative</li>
          <li>Decisions become analytical rather than emotional</li>
        </ul>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Separating Person from Role</h3>
        <p>Feedback often reflects the role or situation someone is in, not their personal opinion of you. This principle applies directly to team dynamics:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>When someone questions your approach → They're fulfilling their responsibility to ensure quality outcomes</li>
          <li>When someone changes course → They're managing new information and constraints</li>
          <li>When someone identifies problems → They're doing their job to catch issues early</li>
          <li>When someone says "not yet" → They're balancing competing priorities and resources</li>
        </ul>

        <p>Once teams adopt this perspective:</p>

      <AskAnnaCallout />

        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Technical discussions become more objective</li>
          <li>People share concerns earlier instead of avoiding conflict</li>
          <li>Feedback is welcomed rather than defended against</li>
          <li>Innovation increases because ideas aren't tied to ego</li>
        </ul>

        <h2 id="four-part-message" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">The Four-Part Message Structure</h2>
        <p>One of the biggest productivity drains in team communication is incomplete context that triggers endless clarification cycles.</p>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">The Solution: Complete Context Upfront</h3>
        <p>Every request, question, or problem report benefits from including four elements:</p>

        <ol className="list-decimal pl-6 space-y-4 my-6 bg-muted/30 p-6 rounded-lg">
          <li><strong>MAIN ISSUE</strong> → What exactly needs attention?</li>
          <li><strong>CONTEXT</strong> → What led to this situation?</li>
          <li><strong>INVESTIGATION</strong> → What have you already tried?</li>
          <li><strong>REQUEST</strong> → What do you need from the recipient?</li>
        </ol>

        <p><strong>Less clear:</strong> "The checkout isn't working"</p>
        <p><strong>More clear:</strong> "Users can't complete checkout when using discount codes - they get stuck on the payment page"</p>

        <h2 id="eleven-principles" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">11 Communication Principles That Enhance Any Team</h2>
        <p>These practices have proven valuable across different teams and methodologies. Each principle addresses a specific communication challenge and its impact on team dynamics.</p>

        <h3 className="text-lg font-medium mb-2 mt-8 text-foreground">Patterns That Create Friction</h3>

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

        <h3 className="text-lg font-medium mb-2 mt-8 text-foreground">Practices That Build Momentum</h3>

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

        <h3 className="text-lg font-medium mb-2 mt-8 text-foreground">The Compound Effect</h3>
        <p>
          When teams adopt these principles together, the impact multiplies. Communication becomes more efficient, trust increases, and the team spends less time clarifying and more time building. These aren't just nice-to-have practices - they're the foundation of high-performing teams.
        </p>
        <p>
          The absence of even a few of these principles creates friction that compounds over time. Breaking this cycle requires deliberate practice of these principles until they become natural team habits.
        </p>
    </>
  );
};

export default CommunicationChapter;
