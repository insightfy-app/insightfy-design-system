BeforeAfterSlider from packages/insightfy-ui. Use via `window.InsightfyUi.BeforeAfterSlider` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface BeforeAfterSliderProps {
  /** Controlled reveal position, 0 (before) – 1 (after). */
  progress?: number;
  /** Enable pointer drag of the handle (uncontrolled fallback). */
  draggable?: boolean;
}
```

## Examples

### Middle

```jsx
() => (
  <div className="bg-white py-4">
    <BeforeAfterSlider progress={0.5} draggable={true} />
  </div>
)
```

### ShowingAfter

```jsx
() => (
  <div className="bg-white py-4">
    <BeforeAfterSlider progress={0.8} draggable={true} />
  </div>
)
```

### ShowingBefore

```jsx
() => (
  <div className="bg-white py-4">
    <BeforeAfterSlider progress={0.2} draggable={true} />
  </div>
)
```
