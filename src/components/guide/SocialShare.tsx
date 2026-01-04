import { Twitter, Linkedin, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const SocialShare = () => {
  const pageUrl = encodeURIComponent(window.location.href);
  const pageTitle = encodeURIComponent("From Scrum to Shape Up: Real-World Insights for Distributed Teams");
  const pageDescription = encodeURIComponent("Battle-tested insights for distributed teams transitioning from Scrum to Shape Up.");

  const shareOnTwitter = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`;
    window.open(twitterUrl, "_blank", "width=550,height=420");
  };

  const shareOnLinkedIn = () => {
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;
    window.open(linkedInUrl, "_blank", "width=550,height=420");
  };

  return (
    <div className="flex items-center gap-3 py-6 border-t border-b border-border/50 my-12">
      <span className="text-sm text-muted-foreground flex items-center gap-2">
        <Share2 className="w-4 h-4" />
        Share this guide:
      </span>
      <Button
        variant="outline"
        size="sm"
        className="gap-2"
        onClick={shareOnTwitter}
      >
        <Twitter className="w-4 h-4" />
        Twitter
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="gap-2"
        onClick={shareOnLinkedIn}
      >
        <Linkedin className="w-4 h-4" />
        LinkedIn
      </Button>
    </div>
  );
};

export default SocialShare;
