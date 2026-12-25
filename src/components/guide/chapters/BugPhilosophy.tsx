import AskAnnaCallout from "../AskAnnaCallout";
import Blockquote from "../Blockquote";

const BugPhilosophyChapter = () => {
  return (
    <>
<p className="text-lg text-muted-foreground mb-8">
          If there's one thing that will transform your relationship with your development team, it's changing how you think about bugs. This might be the most important section in this entire guide.
        </p>

        <h2 id="confession" className="text-xl font-semibold mb-3 mt-8 text-foreground scroll-mt-8">Confession Time</h2>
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

        <h2 id="two-types" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">The Two Types of Bugs Framework</h2>
        <p>Once I stopped taking bugs personally, I could think about them strategically. Here's the framework that transformed how our team handles bugs:</p>

        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-3 text-primary">Type 1: Current Iteration Bugs</h3>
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
            <h3 className="text-lg font-semibold mb-3 text-primary">Type 2: Production Legacy Bugs</h3>
            <p className="text-sm text-muted-foreground mb-4">Issues in existing, previously delivered features</p>
            <p className="mb-3"><strong>Characteristics:</strong></p>
            <ul className="list-disc pl-5 space-y-1 text-sm mb-4">
              <li>Discovered after feature completion</li>
              <li>Team may have limited context on original code</li>
              <li>Often edge cases or environmental issues</li>
              <li>May require archaeological investigation</li>
            </ul>
            <p className="mb-3"><strong>How to Handle:</strong></p>

      <AskAnnaCallout />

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

        <h2 id="strategic-management" className="text-xl font-semibold mb-4 mt-10 text-foreground scroll-mt-8">Strategic Bug Management That Actually Works</h2>

        <h3 className="text-lg font-medium mb-2 mt-6 text-foreground">Key Principles for Strategic Bug Management</h3>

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
        <p><strong>The goal isn't bug-free software - it's software that delivers value despite its imperfections.</strong></p>

        <h3 className="text-lg font-medium mb-2 mt-8 text-foreground">The Decision Framework</h3>
        <p>When a bug is reported:</p>
        <ol className="list-decimal pl-6 space-y-2 mb-4">
          <li>Is it Type 1 or Type 2?</li>
          <li>How many users are affected?</li>
          <li>Is there a workaround?</li>
          <li>What's the business impact?</li>
          <li>What's the effort to fix?</li>
        </ol>
        <p>Based on these answers, decide whether to fix now, fix during cool-down, schedule for next cycle, or accept as a known limitation.</p>
    </>
  );
};

export default BugPhilosophyChapter;
