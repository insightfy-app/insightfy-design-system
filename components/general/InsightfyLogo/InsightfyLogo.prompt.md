InsightfyLogo from packages/insightfy-ui. Use via `window.InsightfyUi.InsightfyLogo` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface InsightfyLogoProps {
  className?: string;
  /** 'gradient' renders the brand gradient; 'mono' uses currentColor. */
  variant?: "gradient" | "mono";
  /** Surface the mark sits on — 'dark' lifts the navy end of the gradient. */
  tone?: "light" | "dark";
  gradientId?: string;
}
```

## Examples

### GradientLight

```jsx
() => (
  <div className="flex items-center justify-center p-10 bg-white">
    <InsightfyLogo className="w-24 h-24" variant="gradient" tone="light" gradientId="prev-grad-light" />
  </div>
)
```

### GradientDark

```jsx
() => (
  <div className="flex items-center justify-center p-10 rounded-2xl" style={{ background: '#0B0A1A' }}>
    <InsightfyLogo className="w-24 h-24" variant="gradient" tone="dark" gradientId="prev-grad-dark" />
  </div>
)
```

### Mono

```jsx
() => (
  <div className="flex items-center justify-center p-10 bg-white">
    <InsightfyLogo className="w-24 h-24" variant="mono" style={{ color: '#1B1955' }} />
  </div>
)
```

### BrandLockup

```jsx
() => (
  <div className="flex items-center gap-3 px-10 py-8 bg-white">
    <InsightfyLogo className="w-10 h-10" variant="gradient" tone="light" gradientId="prev-lockup" />
    <span className="text-2xl font-semibold tracking-tight" style={{ color: '#1B1A2E' }}>Insightfy</span>
  </div>
)
```
