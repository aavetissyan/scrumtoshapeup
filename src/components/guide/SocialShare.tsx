"use client";

import { useEffect, useState } from "react";
import { Twitter, Linkedin, Share2 } from "lucide-react";
import { trackSocialShare } from "@/hooks/use-analytics";
import { SITE_URL } from "@/lib/chapters";

type SocialShareProps = {
  path?: string;
  title?: string;
};

const SocialShare = ({
  path = "/",
  title = "From Scrum to Shape Up: Real-World Insights for Distributed Teams",
}: SocialShareProps) => {
  const [pageUrl, setPageUrl] = useState(`${SITE_URL}${path}`);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
  }, []);

  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(title);
  const twitterHref = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  return (
    <div className="flex flex-wrap items-center gap-3 py-6 border-t border-b border-border/50 my-12">
      <span className="text-sm text-foreground/70 flex items-center gap-2">
        <Share2 className="w-4 h-4" />
        Share this guide:
      </span>
      <a
        href={twitterHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackSocialShare("Twitter")}
        className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
      >
        <Twitter className="w-4 h-4" />
        Twitter
      </a>
      <a
        href={linkedInHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackSocialShare("LinkedIn")}
        className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
      >
        <Linkedin className="w-4 h-4" />
        LinkedIn
      </a>
    </div>
  );
};

export default SocialShare;
