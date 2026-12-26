ROICalculator from packages/insightfy-ui. Use via `window.InsightfyUi.ROICalculator` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface ROICalculatorProps {
  /** When true, count-ups run and content is shown (default true). */
  revealed?: boolean;
}
```

## Examples

### Revealed

```jsx
() => (
  <div className="bg-white py-8 px-4">
    <ROICalculator revealed={true} />
  </div>
)
```

### NotYetRevealed

```jsx
() => (
  <div className="bg-white py-8 px-4">
    <ROICalculator revealed={false} />
  </div>
)
```
