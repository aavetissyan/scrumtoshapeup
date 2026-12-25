"use client";

import { ASK_ANNA_URL } from "@/lib/chapters";
import { trackAskAnnaClick } from "@/hooks/use-analytics";

const AskAnnaCallout = () => {
  return (
    <aside
      className="my-12 border-l-2 border-primary/40 bg-muted/40 px-5 py-5"
      aria-label="Ask Anna"
    >
      <p className="text-foreground/90 leading-relaxed m-0">
        Trying this on a real team and hitting a snag? Send me your specific
        situation via{" "}
        <a
          href={ASK_ANNA_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackAskAnnaClick("mid_guide")}
          className="font-medium text-foreground underline underline-offset-2 hover:text-foreground/80"
        >
          Ask Anna
        </a>{" "}
        (right from Claude, Cursor, or ChatGPT). First real product or delivery
        question is free, and I answer it myself.
      </p>
    </aside>
  );
};

export default AskAnnaCallout;
