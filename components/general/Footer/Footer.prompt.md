Footer from packages/insightfy-ui. Use via `window.InsightfyUi.Footer` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface FooterProps {
  /** When true, content is shown (reveal handled by app on scroll). */
  revealed?: boolean;
  /** Primary CTA href. */
  ctaHref?: string;
  /** Optional renderer for internal navigation links (Privacy, Terms, Refund Policy). Defaults to a plain <a> tag. Pass Next. */
  renderLink?: (href: string, children: React.ReactNode, className?: string) => React.ReactNode;
}
```

## Examples

### Revealed

```jsx
() => (
  <>
    <style>{`[data-footer-content] { visibility: visible !important; opacity: 1 !important; transform: none !important; }`}</style>
    <Footer
      revealed={true}
      ctaHref="mailto:info@insightfy.app"
      renderLink={(href, children, className) => (
        <a href={href} className={className}>{children}</a>
      )}
    />
  </>
)
```
