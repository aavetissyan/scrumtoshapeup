import AskAnnaCallout from "../AskAnnaCallout";

const ConclusionChapter = () => {
  return (
    <>
<p>
          The journey from Scrum to Shape Up taught us something fundamental: <strong>the best methodology is the one that solves your specific problems</strong>.
        </p>
        <p>
          We didn't abandon Scrum because it was broken - we evolved our approach because our context demanded it. The principles we discovered along the way - strategic bug management, effective communication patterns, and meaningful retrospectives - would have improved our work regardless of the project management framework we used.
        </p>
        <p>
          If you're considering a similar transition, remember:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>Start with problems, not solutions.</strong> Understand what's not working before reaching for a new methodology.</li>
          <li><strong>Adapt, don't adopt blindly.</strong> Take what works from any framework and make it your own.</li>
          <li><strong>Invest in communication.</strong> The best process can't overcome poor communication habits.</li>
          <li><strong>Embrace imperfection.</strong> Perfect is the enemy of shipped - and of learning.</li>
          <li><strong>Make transitions gradual.</strong> Change too much too fast and you won't know what's working.</li>
        </ul>
        <p>
          This guide represents our experience - not a prescription. Your context is unique, your challenges are specific, and your solutions should be tailored accordingly.
        </p>

      <AskAnnaCallout />

        <p className="text-lg font-medium text-foreground mt-8">
          The goal isn't to follow Shape Up perfectly or any other methodology. The goal is to find the approach that helps your team do their best work.
        </p>
        <p className="mt-6 text-muted-foreground">
          Good luck on your journey.
        </p>
    </>
  );
};

export default ConclusionChapter;
