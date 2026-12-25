"use client";

import Link from "next/link";
import { Heart, Linkedin, Mail } from "lucide-react";
import {
  PERSONAL_SITE_URL,
  trackAuthorSiteClick,
  trackExternalLink,
} from "@/hooks/use-analytics";
import { author } from "@/lib/content";

const personalSiteLinkClassName =
  "underline-offset-2 hover:underline hover:text-foreground transition-colors";

const AuthorFooter = () => {
  const bioWithoutName = author.bio.paragraph1.replace(`${author.name} `, "");
  const bioParagraph2 = author.bio.paragraph2.replace(/\u2014/g, " - ");

  return (
    <footer className="mt-24 pt-12 border-t border-border">
      <div className="max-w-[720px] mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
              {author.bio.title}
            </h2>
            <p className="text-foreground/80 mb-4 leading-relaxed">
              <a
                href={author.website ?? PERSONAL_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackAuthorSiteClick("about")}
                className={`font-bold text-foreground ${personalSiteLinkClassName}`}
              >
                {author.name}
              </a>{" "}
              {bioWithoutName}
            </p>
            <p className="text-foreground/70 text-sm leading-relaxed">
              {bioParagraph2}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-border/50">
          <a
            href={author.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackExternalLink(author.linkedIn, "LinkedIn")}
            className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            {author.buttons.linkedin}
          </a>

          <a
            href={`mailto:${author.email}`}
            onClick={() =>
              trackExternalLink(`mailto:${author.email}`, "Email")
            }
            className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <Mail className="w-4 h-4" />
            {author.buttons.email}
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-border/30 text-center text-sm text-foreground/70">
          <p className="flex items-center justify-center gap-1 flex-wrap">
            {author.footer.madeWith}{" "}
            <Heart className="w-3 h-3 text-destructive" />{" "}
            {author.footer.byPrefix}{" "}
            <a
              href={author.website ?? PERSONAL_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackAuthorSiteClick("footer")}
              className={personalSiteLinkClassName}
            >
              {author.name}
            </a>
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} {author.footer.copyright}
          </p>
          <p className="mt-3">
            <Link
              href="/privacy/"
              className="underline underline-offset-2 hover:text-foreground"
            >
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default AuthorFooter;
