GrainOverlay from packages/insightfy-ui. Use via `window.InsightfyUi.GrainOverlay` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface GrainOverlayProps {
  className?: string;
}
```

## Examples

### OverDarkSection

```jsx
() => (
  <div className="relative rounded-2xl overflow-hidden" style={{ background: '#0B0A1A', minHeight: 160 }}>
    <GrainOverlay />
    <div className="relative z-10 flex flex-col items-center justify-center p-8 h-full min-h-[160px] gap-2">
      <p className="text-white/60 text-xs font-semibold uppercase tracking-widest">Grain texture overlay</p>
      <p className="text-white text-lg font-semibold">Premium dark surface</p>
    </div>
  </div>
)
```

### OverBrandGradient

```jsx
() => (
  <div
    className="relative rounded-2xl overflow-hidden"
    style={{
      background: 'linear-gradient(135deg, #1B1955 0%, #2493AE 50%, #2BE8A8 100%)',
      minHeight: 160,
    }}
  >
    <GrainOverlay />
    <div className="relative z-10 flex items-center justify-center p-8 h-full min-h-[160px]">
      <p className="text-white/80 text-base font-semibold">Subtle grain over gradient</p>
    </div>
  </div>
)
```
