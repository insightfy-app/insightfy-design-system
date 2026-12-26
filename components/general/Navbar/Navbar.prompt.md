Navbar from packages/insightfy-ui. Use via `window.InsightfyUi.Navbar` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface NavbarProps {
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
```

## Examples

### DefaultLight

```jsx
() => (
  <div style={{ position: 'relative', height: 80, background: '#F7F7FC' }}>
    <Navbar scrolled={false} tone="light" progress={0} ctaHref="#" />
  </div>
)
```

### ScrolledLight

```jsx
() => (
  <div style={{ position: 'relative', height: 80, background: '#F7F7FC' }}>
    <Navbar scrolled={true} tone="light" progress={0.45} ctaHref="#" />
  </div>
)
```

### ScrolledDark

```jsx
() => (
  <div style={{ position: 'relative', height: 80, background: '#0B0A1A' }}>
    <Navbar scrolled={true} tone="dark" progress={0.7} ctaHref="#" />
  </div>
)
```

### ScaledLogo

```jsx
() => (
  <div style={{ position: 'relative', height: 80, background: '#F7F7FC' }}>
    <Navbar scrolled={true} tone="light" progress={0.9} logoScaled={true} ctaHref="#" />
  </div>
)
```
