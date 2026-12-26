ChapterMarker from packages/insightfy-ui. Use via `window.InsightfyUi.ChapterMarker` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface ChapterMarkerProps {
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
```

## Examples

### LightCentered

```jsx
() => (
  <div className="flex items-center justify-center p-10 bg-white">
    <ChapterMarker number="01" label="The Problem" tone="light" align="center" />
  </div>
)
```

### LightLeft

```jsx
() => (
  <div className="flex items-start p-10 bg-white">
    <ChapterMarker number="02" label="Our Approach" tone="light" align="left" />
  </div>
)
```

### DarkCentered

```jsx
() => (
  <div className="flex items-center justify-center p-10 rounded-2xl" style={{ background: '#0B0A1A' }}>
    <ChapterMarker number="03" label="The Impact" tone="dark" align="center" />
  </div>
)
```

### DarkLeft

```jsx
() => (
  <div className="flex items-start p-10 rounded-2xl" style={{ background: '#0B0A1A' }}>
    <ChapterMarker number="04" label="Results" tone="dark" align="left" />
  </div>
)
```
