"use client";

import { Heart, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackExternalLink, trackSupportClick } from "@/hooks/use-analytics";

const AuthorFooter = () => {
  return (
    <footer className="mt-24 pt-12 border-t border-border">
      <div className="max-w-[720px] mx-auto">
        {/* Author Section */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h3 className="font-display text-2xl font-semibold text-foreground mb-4">
              About the Author
            </h3>
            <p className="text-foreground/80 mb-4 leading-relaxed">
              <strong>Anna Avetisyan</strong> is a product manager with extensive experience 
              leading distributed teams through methodology transitions. After successfully 
              implementing Shape Up at an e-sports startup, she documented these insights 
              to help other teams navigate similar challenges.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              This guide represents battle-tested insights from real-world implementation—not 
              theoretical frameworks, but practical lessons learned from the trenches of 
              product development.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-border/50">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => {
              trackExternalLink("https://www.linkedin.com/in/annaav/", "LinkedIn");
              window.open("https://www.linkedin.com/in/annaav/", "_blank");
            }}
          >
            <Linkedin className="w-4 h-4" />
            Connect on LinkedIn
          </Button>
          
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => {
              trackExternalLink("mailto:aavetissyan@gmail.com", "Email");
              window.location.href = "mailto:aavetissyan@gmail.com";
            }}
          >
            <Mail className="w-4 h-4" />
            Get in Touch
          </Button>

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

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border/30 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-3 h-3 text-destructive" /> by Anna Avetisyan
          </p>
          <p className="mt-2">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default AuthorFooter;