"use client";

import { useState } from "react";
import { ASK_ANNA_URL, CONSULTING_EMAIL, CONSULTING_MAILTO, PERSONAL_SITE_URL } from "@/lib/chapters";
import {
  trackAskAnnaClick,
  trackAuthorSiteClick,
  trackConsultingCopyEmail,
  trackConsultingEmailClick,
} from "@/hooks/use-analytics";

const ConversionCard = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    trackConsultingCopyEmail();
    try {
      await navigator.clipboard.writeText(CONSULTING_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      className="my-16 border border-border bg-muted/30 px-6 py-8"
      aria-labelledby="conversion-card-heading"
    >
      <h2
        id="conversion-card-heading"
        className="font-display text-2xl font-semibold text-foreground mb-3"
      >
        60-min Scrum-to-Shape-Up sanity check
      </h2>
      <p className="text-foreground/85 leading-relaxed mb-6">
        Bring your current sprint or roadmap mess, leave with a realistic 6-week
        pilot plan.
      </p>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <a
          href={CONSULTING_MAILTO}
          onClick={() => trackConsultingEmailClick()}
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Email me
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          Copy email
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Copied" : ""}
        </span>
        {copied && (
          <span className="text-sm text-foreground/70" aria-hidden="true">
            Copied
          </span>
        )}
      </div>

      <p className="mb-3">
        <a
          href={ASK_ANNA_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackAskAnnaClick("footer")}
          className="text-foreground font-medium underline underline-offset-2 hover:text-foreground/80"
        >
          Ask a quick question via Ask Anna MCP
        </a>
      </p>
      <p className="mb-0">
        <a
          href={PERSONAL_SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackAuthorSiteClick("conversion")}
          className="text-foreground/80 underline underline-offset-2 hover:text-foreground"
        >
          More work &amp; projects
        </a>
      </p>
    </section>
  );
};

export default ConversionCard;
