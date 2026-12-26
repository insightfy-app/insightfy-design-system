"use strict";
var __dsPreview = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // <define:import.meta.env>
  var init_define_import_meta_env = __esm({
    "<define:import.meta.env>"() {
    }
  });

  // shim:react-shim
  var require_react_shim = __commonJS({
    "shim:react-shim"(exports, module) {
      init_define_import_meta_env();
      var R = window.React;
      function np(p, k) {
        var o = {};
        for (var x in p) if (x !== "children") o[x] = p[x];
        if (k !== void 0) o.key = k;
        return o;
      }
      function jsx3(t, p, k) {
        var c = p && p.children;
        return c === void 0 ? R.createElement(t, np(p, k)) : R.createElement(t, np(p, k), c);
      }
      function jsxs2(t, p, k) {
        return R.createElement.apply(R, [t, np(p, k)].concat(p.children));
      }
      module.exports = R;
      module.exports.jsx = jsx3;
      module.exports.jsxs = jsxs2;
      module.exports.jsxDEV = function(t, p, k, s) {
        return (s ? jsxs2 : jsx3)(t, p, k);
      };
      module.exports.Fragment = R.Fragment;
    }
  });

  // .design-sync/previews/HeroInsightCard.tsx
  var HeroInsightCard_exports = {};
  __export(HeroInsightCard_exports, {
    Default: () => Default,
    OnSubtleBackground: () => OnSubtleBackground
  });
  init_define_import_meta_env();

  // packages/insightfy-ui/dist/index.js
  init_define_import_meta_env();
  var import_react4 = __toESM(require_react_shim());
  var import_jsx_runtime = __toESM(require_react_shim());

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/lucide-react.js
  init_define_import_meta_env();

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/createLucideIcon.js
  init_define_import_meta_env();
  var import_react3 = __toESM(require_react_shim());

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.js
  init_define_import_meta_env();
  var mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
  }).join(" ").trim();

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.js
  init_define_import_meta_env();
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.js
  init_define_import_meta_env();

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.js
  init_define_import_meta_env();
  var toCamelCase = (string) => string.replace(
    /^([A-Z])|[\s-_]+(\w)/g,
    (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
  );

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.js
  var toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/Icon.js
  init_define_import_meta_env();
  var import_react2 = __toESM(require_react_shim());

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/defaultAttributes.js
  init_define_import_meta_env();
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.js
  init_define_import_meta_env();
  var hasA11yProp = (props) => {
    for (const prop in props) {
      if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
        return true;
      }
    }
    return false;
  };

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/context.js
  init_define_import_meta_env();
  var import_react = __toESM(require_react_shim());
  var LucideContext = (0, import_react.createContext)({});
  var useLucideContext = () => (0, import_react.useContext)(LucideContext);

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/Icon.js
  var Icon = (0, import_react2.forwardRef)(
    ({ color, size, strokeWidth, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => {
      const {
        size: contextSize = 24,
        strokeWidth: contextStrokeWidth = 2,
        absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
        color: contextColor = "currentColor",
        className: contextClass = ""
      } = useLucideContext() ?? {};
      const calculatedStrokeWidth = absoluteStrokeWidth ?? contextAbsoluteStrokeWidth ? Number(strokeWidth ?? contextStrokeWidth) * 24 / Number(size ?? contextSize) : strokeWidth ?? contextStrokeWidth;
      return (0, import_react2.createElement)(
        "svg",
        {
          ref,
          ...defaultAttributes,
          width: size ?? contextSize ?? defaultAttributes.width,
          height: size ?? contextSize ?? defaultAttributes.height,
          stroke: color ?? contextColor,
          strokeWidth: calculatedStrokeWidth,
          className: mergeClasses("lucide", contextClass, className),
          ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
          ...rest
        },
        [
          ...iconNode.map(([tag, attrs]) => (0, import_react2.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react3.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
        ref,
        iconNode,
        className: mergeClasses(
          `lucide-${toKebabCase(toPascalCase(iconName))}`,
          `lucide-${iconName}`,
          className
        ),
        ...props
      })
    );
    Component.displayName = toPascalCase(iconName);
    return Component;
  };

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js
  init_define_import_meta_env();
  var __iconNode = [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ];
  var ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode);

  // packages/insightfy-ui/dist/index.js
  function formatAgo(seconds) {
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return remainder === 0 ? `${minutes}m ago` : `${minutes}m ${remainder}s ago`;
  }
  function HeroInsightCard() {
    const [seconds, setSeconds] = (0, import_react4.useState)(42);
    (0, import_react4.useEffect)(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;
      const id = window.setInterval(() => setSeconds((s) => s + 1), 1e3);
      return () => window.clearInterval(id);
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "article",
      {
        className: "w-full bg-white rounded-[1.25rem] border border-line shadow-xl shadow-indigo-950/10 p-6 md:p-7 lg:p-8",
        "aria-live": "polite",
        "aria-label": "Live insight preview",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: "flex items-center gap-2 text-[10px] md:text-[11px] font-semibold uppercase text-brand-deep",
                style: { letterSpacing: "0.22em" },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "relative inline-flex w-2 h-2", "aria-hidden": true, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full rounded-full bg-brand opacity-60 animate-ping" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex w-2 h-2 rounded-full bg-brand-deep" })
                  ] }),
                  "Anomaly surfaced"
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "time",
              {
                className: "text-[10px] md:text-[11px] text-text-muted uppercase tabular-nums",
                style: { letterSpacing: "0.18em" },
                children: formatAgo(seconds)
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { className: "mt-5 md:mt-6 text-lg md:text-xl lg:text-[1.375rem] font-semibold tracking-tight text-text-strong leading-[1.25]", children: [
            "APAC conversion dropped",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tabular-nums text-brand-deep", children: "4.2%" }),
            " this week."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "mt-3 md:mt-4 text-sm md:text-[0.9375rem] text-text-body leading-relaxed", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-text-muted", children: "Root cause · " }),
            "checkout latency on Safari 17.8, APAC edge nodes only."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "mt-6 md:mt-8 pt-5 md:pt-6 border-t border-line flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "a",
              {
                href: "#",
                className: "inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-brand-deep hover:text-ink transition-colors group/link",
                children: [
                  "View full analysis",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    ArrowUpRight,
                    {
                      className: "w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5",
                      "aria-hidden": true
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-[10px] md:text-[11px] text-text-muted", children: "+2 more queued" })
          ] })
        ]
      }
    );
  }
  var HeroInsightCard_default = HeroInsightCard;

  // .design-sync/previews/HeroInsightCard.tsx
  var import_jsx_runtime2 = __toESM(require_react_shim());
  var Default = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center p-8 bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full max-w-md", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(HeroInsightCard_default, {}) }) });
  var OnSubtleBackground = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center p-8", style: { background: "oklch(0.97 0.008 278)" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full max-w-md", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(HeroInsightCard_default, {}) }) });
  return __toCommonJS(HeroInsightCard_exports);
})();
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils/mergeClasses.js:
lucide-react/dist/esm/shared/src/utils/toKebabCase.js:
lucide-react/dist/esm/shared/src/utils/toCamelCase.js:
lucide-react/dist/esm/shared/src/utils/toPascalCase.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.js:
lucide-react/dist/esm/context.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/arrow-up-right.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v1.8.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
