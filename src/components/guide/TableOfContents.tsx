"use client";

import { useState, useEffect } from "react";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  PERSONAL_SITE_URL,
  trackPersonalSiteClick,
  trackTocClick,
} from "@/hooks/use-analytics";
import { site, author } from "@/lib/content";

interface Section {
  id: string;
  title: string;
  level: number;
  children?: Section[];
}

interface TableOfContentsProps {
  sections: Section[];
  activeSection: string;
}

const TableOfContents = ({ sections, activeSection }: TableOfContentsProps) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Auto-expand parent sections when active section changes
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSection]);

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const scrollToSection = (id: string, title: string) => {
    trackTocClick(title);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileOpen(false);
    }
  };

  const renderSection = (section: Section, depth: number = 0) => {
    const isActive = activeSection === section.id;
    const isExpanded = expandedSections.has(section.id);
    const hasChildren = section.children && section.children.length > 0;

    return (
      <div key={section.id}>
        <button
          onClick={() => {
            if (hasChildren) {
              toggleSection(section.id);
            }
            scrollToSection(section.id, section.title);
          }}
          className={cn(
            "w-full text-left py-2 px-3 rounded-md text-sm transition-all duration-200 flex items-center gap-2 group",
            depth > 0 && "ml-4",
            isActive
              ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
              : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
          )}
        >
          {hasChildren && (
            <span className="w-4 h-4 flex items-center justify-center">
              {isExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </span>
          )}
          {!hasChildren && <span className="w-4" />}
          <span className="truncate">{section.title}</span>
        </button>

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
      {/* Mobile Toggle Button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden bg-card shadow-lg"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-72 bg-sidebar border-r border-sidebar-border z-40 transition-transform duration-300 lg:translate-x-0",
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-sidebar-border">
            <h2 className="font-display text-lg font-semibold text-sidebar-foreground">
              {site.sidebar.title}
            </h2>
            <p className="text-xs text-sidebar-foreground/60 mt-1">
              {site.sidebar.subtitle}
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {sections.map((section) => renderSection(section))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border text-xs text-sidebar-foreground/50">
            By{" "}
            <a
              href={author.website ?? PERSONAL_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPersonalSiteClick("toc")}
              className="underline-offset-2 hover:underline hover:text-sidebar-foreground transition-colors"
            >
              {author.name}
            </a>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
};

export default TableOfContents;