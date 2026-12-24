import { useEffect, useCallback, useRef } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Analytics event types
type AnalyticsEvent = {
  event: string;
  category: string;
  label?: string;
  value?: number;
  metadata?: Record<string, any>;
};

const PERSONAL_SITE_URL = "https://annaavetisyan.me";

// Simple analytics tracker that logs events and forwards to GA4 when available
const trackEvent = (eventData: AnalyticsEvent) => {
  // Log to console in development
  if (process.env.NODE_ENV === "development") {
    console.log("[Analytics]", eventData);
  }

  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventData.event, {
      event_category: eventData.category,
      event_label: eventData.label,
      value: eventData.value,
      ...eventData.metadata,
    });
  }
};

// Track page views
export const usePageView = (pageName: string) => {
  useEffect(() => {
    trackEvent({
      event: "page_view",
      category: "Navigation",
      label: pageName,
    });
  }, [pageName]);
};

// Track scroll depth
export const useScrollDepth = () => {
  const milestones = useRef<Set<number>>(new Set());
  
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.round((scrollTop / docHeight) * 100);
      
      const checkpoints = [25, 50, 75, 90, 100];
      
      checkpoints.forEach((checkpoint) => {
        if (scrollPercent >= checkpoint && !milestones.current.has(checkpoint)) {
          milestones.current.add(checkpoint);
          trackEvent({
            event: "scroll_depth",
            category: "Engagement",
            label: `${checkpoint}%`,
            value: checkpoint,
          });
        }
      });
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
};

// Track time on page
export const useTimeOnPage = () => {
  const startTime = useRef(Date.now());
  const intervals = useRef<Set<number>>(new Set());
  
  useEffect(() => {
    const checkTimeSpent = () => {
      const timeSpent = Math.floor((Date.now() - startTime.current) / 1000);
      const checkpoints = [30, 60, 120, 300, 600]; // seconds
      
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

// Track section visibility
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

// Track click events
export const useTrackClick = () => {
  return useCallback((category: string, label: string, metadata?: Record<string, any>) => {
    trackEvent({
      event: "click",
      category,
      label,
      metadata,
    });
  }, []);
};

// Track social shares
export const trackSocialShare = (platform: string) => {
  trackEvent({
    event: "social_share",
    category: "Social",
    label: platform,
  });
};

// Track TOC navigation
export const trackTocClick = (sectionName: string) => {
  trackEvent({
    event: "toc_navigation",
    category: "Navigation",
    label: sectionName,
  });
};

// Track external link clicks
export const trackExternalLink = (url: string, linkName: string) => {
  trackEvent({
    event: "external_link_click",
    category: "Outbound",
    label: linkName,
    metadata: { url },
  });
};

// Track support/donation clicks
export const trackSupportClick = () => {
  trackEvent({
    event: "support_click",
    category: "Conversion",
    label: "Support Guide",
  });
};

// Track clicks to Anna's personal site
export const trackPersonalSiteClick = (location: string) => {
  trackEvent({
    event: "personal_site_click",
    category: "Outbound",
    label: "Personal Site",
    metadata: {
      link_url: PERSONAL_SITE_URL,
      location,
      source_site: "scrumtoshapeup",
    },
  });
};

export { PERSONAL_SITE_URL };
