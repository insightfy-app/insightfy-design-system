import * as React from 'react';

/**
 * Navbar — from packages/insightfy-ui@0.1.0.
 */
export interface NavbarProps {
  /** Glass background + progress visible (driven by scroll in the app). */
  scrolled?: boolean;
  /** Surface tone behind the bar. */
  tone?: "light" | "dark";
  /** 0–1 scroll progress for the top progress bar. */
  progress?: number;
  /** Primary CTA href. */
  ctaHref?: string;
  /** Subtle logo scale-down after deeper scroll (120px trigger). */
  logoScaled?: boolean;
}

export declare const Navbar: React.ComponentType<NavbarProps>;
