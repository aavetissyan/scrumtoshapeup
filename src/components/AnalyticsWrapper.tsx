"use client";

import { useEffect } from "react";
import { usePageView, useScrollDepth, useTimeOnPage } from "@/hooks/use-analytics";

interface AnalyticsWrapperProps {
  pageName: string;
  children: React.ReactNode;
}

export function AnalyticsWrapper({ pageName, children }: AnalyticsWrapperProps) {
  usePageView(pageName);
  useScrollDepth();
  useTimeOnPage();

  return <>{children}</>;
}

