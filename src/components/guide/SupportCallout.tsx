"use client";

import { Coffee, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackSupportClick } from "@/hooks/use-analytics";

const SupportCallout = () => {
  return (
    <div className="my-16 p-8 rounded-xl bg-gradient-to-br from-muted/50 to-muted/30 border border-border/60">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Coffee className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-foreground mb-3">
            Thanks for reading
          </h3>
          <p className="text-foreground/80 mb-4 leading-relaxed">
            If this guide helped you think differently about project management,
            I&apos;m genuinely glad. Writing it was my way of processing what we learned
            during our transition, and I hope some of these ideas prove useful for your team.
          </p>
          <p className="text-muted-foreground text-sm mb-6">
            If you found value here and want to support more content like this,
            consider buying me a coffee. No pressure at all&mdash;sharing the guide with
            someone who might benefit is just as meaningful.
          </p>
          <Button
            className="gap-2 bg-primary hover:bg-primary/90"
            onClick={() => {
              trackSupportClick();
              window.open("https://buy.stripe.com/28E5kDeT58zRfZs8Bxcs800", "_blank");
            }}
          >
            <Heart className="w-4 h-4" />
            Support this guide
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SupportCallout;
