"use client";

import { PERSONAL_SITE_URL } from "@/lib/chapters";
import { trackAuthorSiteClick } from "@/hooks/use-analytics";

type AuthorCreditProps = {
  location?: "hero" | "footer" | "toc" | "about" | "conversion";
};

const AuthorCredit = ({ location = "hero" }: AuthorCreditProps) => {
  return (
    <p className="text-base text-foreground/80 mb-8">
      Written by{" "}
      <a
        href={PERSONAL_SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackAuthorSiteClick(location)}
        className="font-medium text-foreground underline-offset-2 hover:underline"
      >
        Anna Avetisyan
      </a>
      . 10 years helping software teams untangle messy roadmaps and ship.
    </p>
  );
};

export default AuthorCredit;
