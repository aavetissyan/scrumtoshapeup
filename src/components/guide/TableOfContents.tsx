"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  PERSONAL_SITE_URL,
  trackAuthorSiteClick,
  trackTocClick,
} from "@/hooks/use-analytics";
import { site, author } from "@/lib/content";

interface Section {
  id: string;
  title: string;
  href: string;
  level: number;
  children?: Section[];
}

interface TableOfContentsProps {
  sections: Section[];
  activeSection: string;
  activeChapterSlug?: string | null;
}

const TableOfContents = ({
  sections,
  activeSection,
  activeChapterSlug = null,
}: TableOfContentsProps) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    () => new Set(activeChapterSlug ? [activeChapterSlug] : [])
  );
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    if (!activeChapterSlug) return;
    setExpandedSections((prev) => {
      const next = new Set(prev);
      next.add(activeChapterSlug);
      return next;
    });
  }, [activeChapterSlug]);

  useEffect(() => {
    setExpandedSections((prevExpanded) => {
      const newExpanded = new Set(prevExpanded);
      sections.forEach((section) => {
        if (section.children?.some((child) => child.id === activeSection)) {
          newExpanded.add(section.id);
        }
      });
      return newExpanded;
    });
  }, [activeSection, sections]);

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  };

  const closeMobile = () => setIsMobileOpen(false);

  const renderSection = (section: Section, depth: number = 0) => {
    const isActive =
      activeSection === section.id || activeChapterSlug === section.id;
    const isExpanded = expandedSections.has(section.id);
    const hasChildren = Boolean(section.children && section.children.length > 0);

    return (
      <div key={section.id}>
        <div
          className={cn(
            "w-full py-2 px-3 rounded-md text-sm transition-all duration-200 flex items-center gap-2 group",
            depth > 0 && "ml-4",
            isActive
              ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
              : "text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
          )}
        >
          {hasChildren ? (
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-label={isExpanded ? `Collapse ${section.title}` : `Expand ${section.title}`}
              onClick={() => toggleSection(section.id)}
              className="w-4 h-4 flex items-center justify-center shrink-0"
            >
              {isExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          ) : (
            <span className="w-4 shrink-0" />
          )}
          <Link
            href={section.href}
            onClick={() => {
              trackTocClick(section.title);
              closeMobile();
            }}
            className="truncate flex-1 text-left"
          >
            {section.title}
          </Link>
        </div>

        {hasChildren && isExpanded && (
          <div className="mt-1">
            {section.children!.map((child) => renderSection(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {!isMobileOpen && (
        <Button
          variant="outline"
          size="icon"
          className="fixed top-4 left-4 z-50 lg:hidden bg-card shadow-lg"
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open table of contents"
          aria-expanded={false}
        >
          <Menu className="w-5 h-5" />
        </Button>
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-72 bg-sidebar border-r border-sidebar-border z-40 transition-transform duration-300 lg:translate-x-0",
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-label="Guide navigation"
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-sidebar-border flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold text-sidebar-foreground">
                {site.sidebar.title}
              </p>
              <p className="text-xs text-sidebar-foreground/75 mt-1">
                {site.sidebar.subtitle}
              </p>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden shrink-0"
              onClick={closeMobile}
              aria-label="Close table of contents"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {sections.map((section) => renderSection(section))}
          </nav>

          <div className="p-4 border-t border-sidebar-border text-xs text-sidebar-foreground/75">
            By{" "}
            <a
              href={author.website ?? PERSONAL_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackAuthorSiteClick("toc")}
              className="underline-offset-2 hover:underline hover:text-sidebar-foreground transition-colors"
            >
              {author.name}
            </a>
          </div>
        </div>
      </aside>

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default TableOfContents;
