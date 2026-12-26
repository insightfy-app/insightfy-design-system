AnimatedPercentage from packages/insightfy-ui. Use via `window.InsightfyUi.AnimatedPercentage` (bundle loaded from the root `_ds_bundle.js`).

Eased count-up number. `immediate` (reduced motion) skips the animation
and renders the resolved value directly.

## Props

```ts
interface AnimatedPercentageProps {
  target: number;
  active: boolean;
  duration?: number;
  immediate?: boolean;
}
```

## Examples

### ActiveCountUp

```jsx
() => (
  <div className="flex flex-col items-center justify-center gap-1 p-10 bg-white">
    <span className="text-5xl font-semibold tabular-nums text-ink">
      <AnimatedPercentage target={94.7} active={true} />%
    </span>
    <span className="text-sm text-text-muted">accuracy rate</span>
  </div>
)
```

### Inactive

```jsx
() => (
  <div className="flex flex-col items-center justify-center gap-1 p-10 bg-white">
    <span className="text-5xl font-semibold tabular-nums text-text-muted">
      <AnimatedPercentage target={94.7} active={false} />%
    </span>
    <span className="text-sm text-text-muted">pre-reveal state</span>
  </div>
)
```

### Immediate

```jsx
() => (
  <div className="flex items-center justify-center gap-8 p-10 bg-white">
    <div className="flex flex-col items-center gap-1">
      <span className="text-4xl font-semibold tabular-nums text-ink">
        <AnimatedPercentage target={73.2} active={true} immediate={true} />%
      </span>
      <span className="text-xs text-text-muted">conversion lift</span>
    </div>
    <div className="flex flex-col items-center gap-1">
      <span className="text-4xl font-semibold tabular-nums text-brand-deep">
        <AnimatedPercentage target={12.5} active={true} immediate={true} />x
      </span>
      <span className="text-xs text-text-muted">ROI multiplier</span>
    </div>
  </div>
)
```
