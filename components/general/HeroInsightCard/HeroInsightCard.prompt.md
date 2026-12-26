HeroInsightCard from packages/insightfy-ui. Use via `window.InsightfyUi.HeroInsightCard` (bundle loaded from the root `_ds_bundle.js`).

## Examples

### Default

```jsx
() => (
  <div className="flex items-center justify-center p-8 bg-white">
    <div className="w-full max-w-md">
      <HeroInsightCard />
    </div>
  </div>
)
```

### OnSubtleBackground

```jsx
() => (
  <div className="flex items-center justify-center p-8" style={{ background: 'oklch(0.97 0.008 278)' }}>
    <div className="w-full max-w-md">
      <HeroInsightCard />
    </div>
  </div>
)
```
