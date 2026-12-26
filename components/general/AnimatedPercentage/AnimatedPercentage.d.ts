import * as React from 'react';

/**
 * AnimatedPercentage — from packages/insightfy-ui@0.1.0.
 */
export interface AnimatedPercentageProps {
  target: number;
  active: boolean;
  duration?: number;
  immediate?: boolean;
}

export declare const AnimatedPercentage: React.ComponentType<AnimatedPercentageProps>;
