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

  // .design-sync/previews/Navbar.tsx
  var Navbar_exports = {};
  __export(Navbar_exports, {
    DefaultLight: () => DefaultLight,
    ScaledLogo: () => ScaledLogo,
    ScrolledDark: () => ScrolledDark,
    ScrolledLight: () => ScrolledLight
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
  var MARK_PATHS = [
    // Top chevron — apex to the two mid nodes
    "M 24.5 32.5 C 33.5 25.5, 45 12, 50 2.5 C 55 12, 66.5 25.5, 75.5 32.5",
    // Center stem forking to bottom-left node
    "M 50 35.5 C 50 47, 49 52, 46.5 60 C 43.5 68, 39 75, 33 80.5 C 28 85, 22 88, 14.8 89.3",
    // Center stem forking to bottom-right node
    "M 50 35.5 C 50 47, 51 52, 53.5 60 C 56.5 68, 61 75, 67 80.5 C 72 85, 78 88, 85.2 89.3",
    // Left arc sweeping to the edge
    "M 39 30 C 39.5 38, 39 46, 37 53 C 34.5 61, 30 68, 24 73.5 C 18 78.5, 11 80.5, 3.5 81",
    // Right arc sweeping to the edge
    "M 61 30 C 60.5 38, 61 46, 63 53 C 65.5 61, 70 68, 76 73.5 C 82 78.5, 89 80.5, 96.5 81"
  ];
  var MARK_NODES = [
    [21, 36.5],
    [79, 36.5],
    [50, 31],
    [11, 91],
    [89, 91]
  ];
  var GRADIENT_STOPS = [
    { offset: "0", color: "#1B1955" },
    { offset: "0.5", color: "#2493AE" },
    { offset: "1", color: "#2BE8A8" }
  ];
  var GRADIENT_STOPS_ON_DARK = [
    { offset: "0", color: "#4A50B5" },
    { offset: "0.5", color: "#2BA7C2" },
    { offset: "1", color: "#2FEAAB" }
  ];
  var InsightfyLogo = ({
    className,
    variant = "gradient",
    tone = "light",
    gradientId = "insightfy-mark-gradient"
  }) => {
    const stroke = variant === "gradient" ? `url(#${gradientId})` : "currentColor";
    const stops = tone === "dark" ? GRADIENT_STOPS_ON_DARK : GRADIENT_STOPS;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "svg",
      {
        viewBox: "0 0 100 97",
        className,
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true",
        children: [
          variant === "gradient" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "linearGradient",
            {
              id: gradientId,
              gradientUnits: "userSpaceOnUse",
              x1: "0",
              y1: "97",
              x2: "100",
              y2: "0",
              children: stops.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: s.offset, stopColor: s.color }, s.offset))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { stroke, strokeWidth: "5", strokeLinecap: "round", children: MARK_PATHS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d }, d)) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { stroke, strokeWidth: "3.5", children: MARK_NODES.map(([cx, cy]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx, cy, r: "3.8" }, `${cx}-${cy}`)) })
        ]
      }
    );
  };
  var Navbar = ({
    scrolled = false,
    tone = "light",
    progress = 0,
    ctaHref = "#",
    logoScaled = false
  }) => {
    const dark = tone === "dark";
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "fixed top-0 w-full z-50", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: `absolute inset-0 backdrop-blur-lg border-b pointer-events-none transition-all duration-500 ${scrolled ? "opacity-100" : "opacity-0"} ${dark ? "bg-night/70 border-white/10" : "bg-white/75 border-line/60"}`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "div",
        {
          className: `absolute bottom-0 left-0 right-0 h-px pointer-events-none transition-colors duration-500 ${dark ? "bg-mint/50" : "bg-brand-deep/40"}`,
          style: {
            transform: `scaleX(${progress})`,
            transformOrigin: "left center"
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-center h-14 md:h-[72px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "a",
          {
            href: "/",
            className: "flex items-center gap-2.5 md:gap-3 hover:opacity-80",
            style: {
              transform: logoScaled ? "scale(0.9)" : "scale(1)",
              transformOrigin: "left center",
              transition: "transform 0.5s cubic-bezier(0.215, 0.61, 0.355, 1), opacity 0.2s ease"
            },
            "aria-label": "Insightfy — home",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                InsightfyLogo,
                {
                  gradientId: dark ? "nav-mark-dark" : "nav-mark",
                  tone,
                  className: "w-7 h-7 md:w-9 md:h-9"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "span",
                {
                  className: `text-lg md:text-xl font-semibold tracking-tight transition-colors duration-500 ${dark ? "text-white" : "text-ink"}`,
                  children: "Insightfy"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "a",
          {
            href: ctaHref,
            className: `group/nav-cta inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-500 ${dark ? "text-white hover:text-mint" : "text-ink hover:text-brand-deep"}`,
            children: [
              "Say hello",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                ArrowUpRight,
                {
                  className: "w-3.5 h-3.5 opacity-70 transition-all group-hover/nav-cta:opacity-100 group-hover/nav-cta:translate-x-0.5 group-hover/nav-cta:-translate-y-0.5",
                  "aria-hidden": true
                }
              )
            ]
          }
        )
      ] }) })
    ] });
  };

  // .design-sync/previews/Navbar.tsx
  var import_jsx_runtime2 = __toESM(require_react_shim());
  var DefaultLight = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { position: "relative", height: 80, background: "#F7F7FC" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Navbar, { scrolled: false, tone: "light", progress: 0, ctaHref: "#" }) });
  var ScrolledLight = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { position: "relative", height: 80, background: "#F7F7FC" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Navbar, { scrolled: true, tone: "light", progress: 0.45, ctaHref: "#" }) });
  var ScrolledDark = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { position: "relative", height: 80, background: "#0B0A1A" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Navbar, { scrolled: true, tone: "dark", progress: 0.7, ctaHref: "#" }) });
  var ScaledLogo = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { position: "relative", height: 80, background: "#F7F7FC" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Navbar, { scrolled: true, tone: "light", progress: 0.9, logoScaled: true, ctaHref: "#" }) });
  return __toCommonJS(Navbar_exports);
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
