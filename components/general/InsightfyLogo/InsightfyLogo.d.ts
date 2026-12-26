import * as React from 'react';

/**
 * InsightfyLogo — from packages/insightfy-ui@0.1.0.
 */
export interface InsightfyLogoProps {
  className?: string;
  /** 'gradient' renders the brand gradient; 'mono' uses currentColor. */
  variant?: "gradient" | "mono";
  /** Surface the mark sits on — 'dark' lifts the navy end of the gradient. */
  tone?: "light" | "dark";
  gradientId?: string;
}

export declare const InsightfyLogo: React.ComponentType<InsightfyLogoProps>;
