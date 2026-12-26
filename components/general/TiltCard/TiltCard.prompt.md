TiltCard from packages/insightfy-ui. Use via `window.InsightfyUi.TiltCard` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}
```

## Examples

### WithMetricCard

```jsx
() => (
  <div className="flex items-center justify-center p-10 bg-white">
    <TiltCard className="w-64 rounded-2xl border border-line shadow-xl shadow-indigo-950/10 p-6 bg-white">
      <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">Revenue impact</p>
      <p className="text-4xl font-semibold tabular-nums text-ink">+$142k</p>
      <p className="text-sm text-text-body mt-2">detected in APAC this week</p>
    </TiltCard>
  </div>
)
```

### WithInsightCard

```jsx
() => (
  <div className="flex items-center justify-center p-10 bg-white">
    <TiltCard className="w-72 rounded-2xl border border-line shadow-lg p-6 bg-white">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-2 h-2 rounded-full bg-brand-deep animate-ping" />
        <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-deep">Live</span>
      </div>
      <p className="text-base font-semibold text-text-strong leading-snug">Checkout latency spiked on mobile Safari</p>
      <p className="text-sm text-text-muted mt-2">3 root causes identified · 2m ago</p>
    </TiltCard>
  </div>
)
```
