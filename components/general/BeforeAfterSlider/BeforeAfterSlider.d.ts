import * as React from 'react';

/**
 * BeforeAfterSlider — from packages/insightfy-ui@0.1.0.
 */
export interface BeforeAfterSliderProps {
  /** Controlled reveal position, 0 (before) – 1 (after). */
  progress?: number;
  /** Enable pointer drag of the handle (uncontrolled fallback). */
  draggable?: boolean;
}

export declare const BeforeAfterSlider: React.ComponentType<BeforeAfterSliderProps>;
