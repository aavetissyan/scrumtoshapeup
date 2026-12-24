"use client";

import { Heart, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PERSONAL_SITE_URL,
  trackExternalLink,
  trackPersonalSiteClick,
  trackSupportClick,
} from "@/hooks/use-analytics";
import { author } from "@/lib/content";

const personalSiteLinkClassName =
  "underline-offset-2 hover:underline hover:text-foreground transition-colors";

const AuthorFooter = () => {
  return (
    <footer className="mt-24 pt-12 border-t border-border">
      <div className="max-w-[720px] mx-auto">
        {/* Author Section */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h3 className="font-display text-2xl font-semibold text-foreground mb-4">
              {author.bio.title}
            </h3>
            <p className="text-foreground/80 mb-4 leading-relaxed">
              <a
                href={author.website ?? PERSONAL_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPersonalSiteClick("about")}
                className={`font-bold text-foreground ${personalSiteLinkClassName}`}
              >
                {author.name}
              </a>{" "}
              {author.bio.paragraph1.replace(`${author.name} `, "")}
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {author.bio.paragraph2}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-border/50">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => {
              trackExternalLink(author.linkedIn, "LinkedIn");
              window.open(author.linkedIn, "_blank");
            }}
          >
            <Linkedin className="w-4 h-4" />
            {author.buttons.linkedin}
          </Button>

          <Button
            variant="outline"
            className="gap-2"
            onClick={() => {
              trackExternalLink(`mailto:${author.email}`, "Email");
              window.location.href = `mailto:${author.email}`;
            }}
          >
            <Mail className="w-4 h-4" />
            {author.buttons.email}
          </Button>

          <Button
            className="gap-2 bg-primary hover:bg-primary/90"
            onClick={() => {
              trackSupportClick();
              window.open("https://buy.stripe.com/28E5kDeT58zRfZs8Bxcs800", "_blank");
            }}
          >
            <Heart className="w-4 h-4" />
            {author.buttons.support}
          </Button>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border/30 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1 flex-wrap">
            {author.footer.madeWith}{" "}
            <Heart className="w-3 h-3 text-destructive" />{" "}
            {author.footer.byPrefix}{" "}
            <a
              href={author.website ?? PERSONAL_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPersonalSiteClick("footer")}
              className={personalSiteLinkClassName}
            >
              {author.name}
            </a>
          </p>
          <p className="mt-2">© {new Date().getFullYear()} {author.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default AuthorFooter;
