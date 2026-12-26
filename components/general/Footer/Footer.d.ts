import * as React from 'react';

/**
 * Footer — from packages/insightfy-ui@0.1.0.
 */
export interface FooterProps {
  /** When true, content is shown (reveal handled by app on scroll). */
  revealed?: boolean;
  /** Primary CTA href. */
  ctaHref?: string;
  /** Optional renderer for internal navigation links (Privacy, Terms, Refund Policy). Defaults to a plain <a> tag. Pass Next. */
  renderLink?: (href: string, children: React.ReactNode, className?: string) => React.ReactNode;
}

export declare const Footer: React.ComponentType<FooterProps>;
