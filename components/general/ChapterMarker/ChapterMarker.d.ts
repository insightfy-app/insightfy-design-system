import * as React from 'react';

/**
 * ChapterMarker — from packages/insightfy-ui@0.1.0.
 */
export interface ChapterMarkerProps {
  number: string;
  label: string;
  /** Surface tone — controls label/rule contrast over light vs dark backgrounds. */
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export declare const ChapterMarker: React.ComponentType<ChapterMarkerProps>;
