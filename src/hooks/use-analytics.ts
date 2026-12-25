"use client";

import { useEffect, useCallback, useRef } from "react";
import { PERSONAL_SITE_URL } from "@/lib/chapters";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type AnalyticsEvent = {
  event: string;
  category: string;
  label?: string;
  value?: number;
  metadata?: Record<string, unknown>;
};

const safeGtag = (...args: unknown[]) => {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag(...args);
    }
  } catch {
    // Analytics must never break the UI
  }
};

const trackEvent = (eventData: AnalyticsEvent) => {
  if (process.env.NODE_ENV === "development") {
    console.log("[Analytics]", eventData);
  }

  safeGtag("event", eventData.event, {
    event_category: eventData.category,
    event_label: eventData.label,
    value: eventData.value,
    ...eventData.metadata,
  });
};

export const usePageView = (pageName: string) => {
  useEffect(() => {
    trackEvent({
      event: "page_view",
      category: "Navigation",
      label: pageName,
    });
  }, [pageName]);
};

export const useScrollDepth = () => {
  const milestones = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (typeof window === "undefined") return;

    milestones.current = new Set();

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const scrollPercent = Math.round((scrollTop / docHeight) * 100);
      const checkpoints = [25, 50, 75, 100] as const;

      checkpoints.forEach((checkpoint) => {
        if (scrollPercent >= checkpoint && !milestones.current.has(checkpoint)) {
          milestones.current.add(checkpoint);
          safeGtag("event", "scroll_depth", { percent: checkpoint });
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
};

export const useTimeOnPage = () => {
  const startTime = useRef(Date.now());
  const intervals = useRef<Set<number>>(new Set());

  useEffect(() => {
    startTime.current = Date.now();
    intervals.current = new Set();

    const checkTimeSpent = () => {
      const timeSpent = Math.floor((Date.now() - startTime.current) / 1000);
      const checkpoints = [30, 60, 120, 300, 600];

      checkpoints.forEach((checkpoint) => {
        if (timeSpent >= checkpoint && !intervals.current.has(checkpoint)) {
          intervals.current.add(checkpoint);
          trackEvent({
            event: "time_on_page",
            category: "Engagement",
            label: `${checkpoint}s`,
            value: checkpoint,
          });
        }
      });
    };

    const interval = setInterval(checkTimeSpent, 5000);
    return () => clearInterval(interval);
  }, []);
};

export const useSectionView = (sectionId: string, sectionName: string) => {
  const hasTracked = useRef(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const element = document.getElementById(sectionId);
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTracked.current) {
            hasTracked.current = true;
            trackEvent({
              event: "section_view",
              category: "Content",
              label: sectionName,
              metadata: { sectionId },
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [sectionId, sectionName]);
};

export const useTrackClick = () => {
  return useCallback(
    (category: string, label: string, metadata?: Record<string, unknown>) => {
      trackEvent({
        event: "click",
        category,
        label,
        metadata,
      });
    },
    []
  );
};

export const trackSocialShare = (platform: string) => {
  trackEvent({
    event: "social_share",
    category: "Social",
    label: platform,
  });
};

export const trackTocClick = (sectionName: string) => {
  trackEvent({
    event: "toc_navigation",
    category: "Navigation",
    label: sectionName,
  });
};

export const trackExternalLink = (url: string, linkName: string) => {
  trackEvent({
    event: "external_link_click",
    category: "Outbound",
    label: linkName,
    metadata: { url },
  });
};

export const trackAskAnnaClick = (placement: "mid_guide" | "footer") => {
  safeGtag("event", "ask_anna_click", { placement });
};

export const trackConsultingEmailClick = () => {
  safeGtag("event", "consulting_email_click");
};

export const trackConsultingCopyEmail = () => {
  safeGtag("event", "consulting_copy_email");
};

export const trackAuthorSiteClick = (
  location: "hero" | "footer" | "toc" | "about" | "conversion"
) => {
  safeGtag("event", "author_site_click", {
    link_url: PERSONAL_SITE_URL,
    location,
  });
};

/** @deprecated Use trackAuthorSiteClick */
export const trackPersonalSiteClick = trackAuthorSiteClick;

export { PERSONAL_SITE_URL };
