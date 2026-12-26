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

  // .design-sync/previews/BeforeAfterSlider.tsx
  var BeforeAfterSlider_exports = {};
  __export(BeforeAfterSlider_exports, {
    Middle: () => Middle,
    ShowingAfter: () => ShowingAfter,
    ShowingBefore: () => ShowingBefore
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

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/activity.js
  init_define_import_meta_env();
  var __iconNode = [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse"
      }
    ]
  ];
  var Activity = createLucideIcon("activity", __iconNode);

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/arrow-right.js
  init_define_import_meta_env();
  var __iconNode2 = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ];
  var ArrowRight = createLucideIcon("arrow-right", __iconNode2);

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/grip-vertical.js
  init_define_import_meta_env();
  var __iconNode3 = [
    ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
    ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
    ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
    ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
    ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
    ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
  ];
  var GripVertical = createLucideIcon("grip-vertical", __iconNode3);

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/shield-check.js
  init_define_import_meta_env();
  var __iconNode4 = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ];
  var ShieldCheck = createLucideIcon("shield-check", __iconNode4);

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/sparkles.js
  init_define_import_meta_env();
  var __iconNode5 = [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
        key: "1s2grr"
      }
    ],
    ["path", { d: "M20 2v4", key: "1rf3ol" }],
    ["path", { d: "M22 4h-4", key: "gwowj6" }],
    ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
  ];
  var Sparkles = createLucideIcon("sparkles", __iconNode5);

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/table.js
  init_define_import_meta_env();
  var __iconNode6 = [
    ["path", { d: "M12 3v18", key: "108xh3" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "M3 15h18", key: "5xshup" }]
  ];
  var Table = createLucideIcon("table", __iconNode6);

  // node_modules/.pnpm/lucide-react@1.8.0_react@19.2.4/node_modules/lucide-react/dist/esm/icons/trending-up.js
  init_define_import_meta_env();
  var __iconNode7 = [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ];
  var TrendingUp = createLucideIcon("trending-up", __iconNode7);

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
  var BeforeAfterSlider = ({
    progress: progressProp = 0.55,
    draggable = true
  }) => {
    const [displayProgress, setDisplayProgress] = (0, import_react4.useState)(progressProp);
    const frameRef = (0, import_react4.useRef)(null);
    const handleRef = (0, import_react4.useRef)(null);
    const displayProgressRef = (0, import_react4.useRef)(displayProgress);
    const progressTweenRef = (0, import_react4.useRef)(null);
    const draggingRef = (0, import_react4.useRef)(false);
    const dragProgressRef = (0, import_react4.useRef)(null);
    (0, import_react4.useEffect)(() => {
      if (draggingRef.current) return;
      if (!draggable) {
        displayProgressRef.current = progressProp;
        setDisplayProgress(progressProp);
        return;
      }
      const target = progressProp;
      const start = displayProgressRef.current;
      const delta = target - start;
      if (Math.abs(delta) < 0.05) {
        displayProgressRef.current = target;
        setDisplayProgress(target);
        return;
      }
      const duration = 220;
      const startTime = performance.now();
      if (progressTweenRef.current) {
        window.cancelAnimationFrame(progressTweenRef.current);
      }
      const tick = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - (1 - t) ** 3;
        const next = start + delta * eased;
        displayProgressRef.current = next;
        setDisplayProgress(next);
        if (t < 1) {
          progressTweenRef.current = window.requestAnimationFrame(tick);
        } else {
          progressTweenRef.current = null;
        }
      };
      progressTweenRef.current = window.requestAnimationFrame(tick);
      return () => {
        if (progressTweenRef.current) {
          window.cancelAnimationFrame(progressTweenRef.current);
          progressTweenRef.current = null;
        }
      };
    }, [progressProp, draggable]);
    (0, import_react4.useEffect)(() => {
      const frame = frameRef.current;
      const handle = handleRef.current;
      if (!frame || !handle || !draggable) return;
      const stopDrag = () => {
        draggingRef.current = false;
        dragProgressRef.current = null;
      };
      const applyDragProgress = (clientX) => {
        const rect = frame.getBoundingClientRect();
        const x = Math.max(rect.left, Math.min(rect.right, clientX));
        const split = (x - rect.left) / Math.max(rect.width, 1) * 100;
        const revealProgress = Math.max(0, Math.min(1, 1 - split / 100));
        dragProgressRef.current = revealProgress;
        displayProgressRef.current = revealProgress;
        setDisplayProgress(revealProgress);
      };
      const onPointerMove = (event) => {
        if (!draggingRef.current) return;
        applyDragProgress(event.clientX);
      };
      const onPointerUp = () => stopDrag();
      const onPointerDown = (event) => {
        draggingRef.current = true;
        applyDragProgress(event.clientX);
        handle.setPointerCapture(event.pointerId);
        event.preventDefault();
      };
      handle.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
      return () => {
        handle.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
      };
    }, [draggable]);
    const clamp01 = (value) => Math.max(0, Math.min(1, value));
    const remapProgress = (value, start, end) => {
      if (end <= start) return 0;
      return clamp01((value - start) / (end - start));
    };
    const easeOutCubic = (value) => 1 - (1 - value) ** 3;
    const lerp = (start, end, amount) => start + (end - start) * amount;
    const toHex = (value) => Math.round(value).toString(16).padStart(2, "0");
    const rgbToHex = (r, g, b) => `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    const insightProgress = easeOutCubic(remapProgress(displayProgress, 0.52, 1));
    const chartProgress = easeOutCubic(remapProgress(displayProgress, 0.72, 1));
    const finalChipVisible = displayProgress >= 0.9;
    const frameToneProgress = easeOutCubic(remapProgress(displayProgress, 0.08, 1));
    const endHoldWarmth = easeOutCubic(remapProgress(displayProgress, 0.88, 1));
    const warmMix = (base, warm) => lerp(base, warm, endHoldWarmth);
    const frameBackground = rgbToHex(
      warmMix(lerp(225, 244, frameToneProgress), lerp(232, 249, frameToneProgress)),
      warmMix(lerp(230, 247, frameToneProgress), lerp(236, 251, frameToneProgress)),
      warmMix(lerp(241, 253, frameToneProgress), lerp(246, 255, frameToneProgress))
    );
    const oldPanelBackground = rgbToHex(
      warmMix(lerp(244, 250, frameToneProgress), lerp(247, 252, frameToneProgress)),
      warmMix(lerp(246, 252, frameToneProgress), lerp(249, 253, frameToneProgress)),
      warmMix(lerp(251, 255, frameToneProgress), lerp(253, 255, frameToneProgress))
    );
    const afterPanelBackground = rgbToHex(
      warmMix(lerp(232, 243, frameToneProgress), lerp(238, 247, frameToneProgress)),
      warmMix(lerp(238, 247, frameToneProgress), lerp(243, 250, frameToneProgress)),
      warmMix(lerp(247, 253, frameToneProgress), lerp(250, 255, frameToneProgress))
    );
    const contentPanelBackground = rgbToHex(
      warmMix(lerp(236, 246, frameToneProgress), lerp(241, 249, frameToneProgress)),
      warmMix(lerp(241, 249, frameToneProgress), lerp(245, 251, frameToneProgress)),
      warmMix(lerp(248, 253, frameToneProgress), lerp(251, 255, frameToneProgress))
    );
    const dividerGlowOpacity = lerp(0.28, 0.52, frameToneProgress);
    const dividerGlowSpread = lerp(14, 26, frameToneProgress);
    const splitPct = Math.min(97, 100 - displayProgress * 100);
    const handlePct = Math.max(2.5, Math.min(97, splitPct));
    const handleVisible = displayProgress < 0.985;
    const projectedValue = `$${(1.2 * insightProgress).toFixed(1)}M`;
    const cohortValue = `${Math.round(45 * insightProgress)}k`;
    const churnValue = insightProgress < 0.45 ? "Scanning..." : insightProgress < 0.75 ? "Stabilizing" : "Low";
    const oldPanelStyle = {
      filter: `saturate(${1 - displayProgress * 0.15})`,
      opacity: 1 - displayProgress * 0.12
    };
    const spreadsheetCols = ["A", "B", "C", "D", "E", "F"];
    const spreadsheetData = [
      ["ID-1000", "Completed", "$4218.45", "#DIV/0!", "72.3401", ""],
      ["ID-1001", "Completed", "$831.22", "#DIV/0!", "14.8823", ""],
      ["ID-1002", "Completed", "$2947.80", "#DIV/0!", "55.1209", ""],
      ["ID-1003", "#REF!", "$1123.67", "#DIV/0!", "88.4402", ""],
      ["ID-1004", "Completed", "$3788.91", "#DIV/0!", "31.7761", ""],
      ["ID-1005", "Completed", "$642.33", "#DIV/0!", "97.2214", ""],
      ["ID-1006", "#REF!", "$4910.55", "#DIV/0!", "7.6609", ""],
      ["ID-1007", "Completed", "$2201.18", "#DIV/0!", "44.9983", ""],
      ["ID-1008", "Completed", "$378.44", "#DIV/0!", "62.3370", ""],
      ["ID-1009", "#REF!", "$1856.72", "#DIV/0!", "19.5541", ""],
      ["ID-1010", "Completed", "$3012.60", "#DIV/0!", "83.7712", ""],
      ["ID-1011", "Completed", "$4499.11", "#DIV/0!", "26.0038", ""],
      ["ID-1012", "#REF!", "$799.83", "#DIV/0!", "51.4290", ""],
      ["ID-1013", "Completed", "$2677.29", "#DIV/0!", "70.8821", ""],
      ["ID-1014", "Completed", "$1344.57", "#DIV/0!", "38.1193", ""]
    ];
    const chartValues = [40, 65, 50, 85, 95];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-full", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "div",
        {
          ref: frameRef,
          className: "relative w-full h-[380px] sm:h-[450px] md:h-[600px] rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl shadow-indigo-900/10 border border-slate-200 select-none",
          style: {
            "--split": `${splitPct}%`,
            "--handle": `${handlePct}%`,
            backgroundColor: frameBackground
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: "absolute inset-0 overflow-hidden flex flex-col font-mono text-[9px] sm:text-[10px] md:text-xs text-slate-600",
                style: {
                  ...oldPanelStyle,
                  backgroundColor: oldPanelBackground
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex border-b border-slate-300 bg-slate-100", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 md:w-12 border-r border-slate-300 bg-slate-200 flex-shrink-0" }),
                    spreadsheetCols.map((col, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "div",
                      {
                        className: "flex-1 min-w-[60px] md:min-w-[100px] p-1.5 md:p-2 border-r border-slate-300 font-bold bg-slate-200 truncate",
                        children: col
                      },
                      i
                    ))
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex-1 overflow-hidden relative", children: [
                    spreadsheetData.map((row, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex border-b border-slate-200", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 md:w-12 border-r border-slate-300 bg-slate-100 text-center p-1.5 md:p-2 flex-shrink-0", children: rIdx + 1 }),
                      row.map((cell, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "div",
                        {
                          className: `flex-1 min-w-[60px] md:min-w-[100px] p-1.5 md:p-2 border-r border-slate-200 truncate ${cell.includes("#") ? "bg-red-50 text-red-600 font-bold" : ""}`,
                          children: cell
                        },
                        cIdx
                      ))
                    ] }, rIdx)),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-white/50 backdrop-blur-[1px] flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "div",
                      {
                        className: "bg-white border border-rose-200 text-rose-700 px-4 md:px-6 py-3 md:py-4 rounded-xl shadow-2xl flex flex-col items-center transition-opacity duration-300",
                        style: { opacity: displayProgress > 0.3 ? 0 : 1 },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, { className: "w-5 h-5 md:w-8 md:h-8 mb-1 md:mb-2 text-rose-500" }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-bold font-sans text-xs md:text-lg", children: "Data Overload" })
                        ]
                      }
                    ) })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                className: "absolute inset-0 overflow-hidden shadow-[-15px_0_25px_rgba(0,0,0,0.1)] z-10 font-sans pointer-events-none",
                style: {
                  clipPath: "inset(0 0 0 var(--split))",
                  willChange: "clip-path",
                  backgroundColor: afterPanelBackground
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "absolute inset-0 h-full flex", suppressHydrationWarning: true, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "w-40 md:w-64 border-r border-slate-200 bg-white p-4 md:p-6 hidden sm:flex flex-col flex-shrink-0", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2.5 md:gap-3 mb-6 md:mb-10", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InsightfyLogo, { gradientId: "mock-mark", className: "w-6 h-6 md:w-8 md:h-8" }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-base md:text-xl font-semibold tracking-tight text-ink", children: "Insightfy" })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "space-y-1.5 md:space-y-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-bold bg-brand/10 text-brand-deep", children: "Overview" }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium text-slate-500", children: "Analytics" }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-medium text-slate-500", children: "Risk" })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "div",
                    {
                      className: "flex-1 p-3 sm:p-5 md:p-10 flex flex-col overflow-hidden",
                      style: { backgroundColor: contentPanelBackground },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "flex justify-between items-center mb-4 md:mb-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "text-base sm:text-xl md:text-2xl font-bold text-slate-900 truncate", children: "Q4 Directives" }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-brand-deep text-[10px] md:text-sm font-medium mt-0.5 md:mt-1 flex items-center gap-1", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 md:w-4 md:h-4" }),
                            " AI Analysis Complete"
                          ] })
                        ] }) }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6 mb-4 md:mb-8", children: [
                          {
                            title: "Projected",
                            value: projectedValue,
                            trend: "+14%",
                            icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "text-brand w-3 h-3 md:w-5 md:h-5" })
                          },
                          {
                            title: "Churn Risk",
                            value: churnValue,
                            trend: "-2%",
                            icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "text-indigo-500 w-3 h-3 md:w-5 md:h-5" })
                          },
                          {
                            title: "Cohort",
                            value: cohortValue,
                            trend: "+5%",
                            icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "text-brand-deep w-3 h-3 md:w-5 md:h-5" }),
                            hideOnSmall: true
                          }
                        ].map((card, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                          "div",
                          {
                            className: `bg-white p-3 md:p-6 rounded-xl md:rounded-2xl border border-slate-100 shadow-sm flex flex-col ${card.hideOnSmall ? "hidden lg:flex" : "flex"}`,
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between items-start mb-2 md:mb-4", children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-slate-500 text-[9px] md:text-xs font-bold uppercase tracking-wider truncate mr-1", children: card.title }),
                                card.icon
                              ] }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-end gap-1.5 md:gap-3 mt-auto min-w-0", children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "span",
                                  {
                                    className: `font-extrabold text-slate-900 ${card.value.length > 6 ? "text-sm sm:text-lg lg:text-xl" : "text-lg sm:text-2xl lg:text-3xl"}`,
                                    children: card.value
                                  }
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "span",
                                  {
                                    className: `text-[9px] md:text-sm font-bold mb-0.5 md:mb-1 ${card.trend.startsWith("+") || card.title === "Churn Risk" ? "text-brand-deep" : "text-rose-600"}`,
                                    children: card.trend
                                  }
                                )
                              ] })
                            ]
                          },
                          i
                        )) }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bg-white p-3 md:p-6 rounded-xl md:rounded-2xl border border-slate-100 shadow-sm flex-1 min-h-[90px] md:min-h-[120px] flex flex-col justify-end relative", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-bold text-slate-800 text-[10px] md:text-sm absolute top-3 md:top-6 left-3 md:left-6", children: "Forecast vs Actual" }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex gap-1.5 md:gap-4 h-3/4 items-end mt-6 md:mt-8 w-full", children: chartValues.map((val, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            "div",
                            {
                              className: "flex-1 flex justify-center items-end gap-[1px] md:gap-1 h-full",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "div",
                                  {
                                    className: "w-1/2 bg-indigo-100 rounded-t-[1px] md:rounded-t-sm",
                                    style: { height: `${(val - 10) * chartProgress}%` }
                                  }
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "div",
                                  {
                                    className: "w-1/2 bg-gradient-to-t from-brand-deep to-brand rounded-t-[1px] md:rounded-t-sm shadow-md",
                                    style: { height: `${val * chartProgress}%` }
                                  }
                                )
                              ]
                            },
                            idx
                          )) })
                        ] })
                      ]
                    }
                  )
                ] })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                className: "absolute top-0 bottom-0 w-px z-20 pointer-events-none",
                style: {
                  left: "var(--handle)",
                  boxShadow: `0 0 ${dividerGlowSpread}px rgba(15, 23, 42, ${dividerGlowOpacity})`,
                  backgroundColor: "white"
                }
              }
            ),
            draggable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                ref: handleRef,
                className: "absolute top-0 bottom-0 w-8 md:w-12 -ml-4 md:-ml-6 z-20 flex items-center justify-center cursor-ew-resize touch-none",
                style: {
                  left: "var(--handle)",
                  opacity: handleVisible ? 1 : 0,
                  transition: "opacity 0.3s"
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "div",
                    {
                      className: "w-1 md:w-1.5 h-full bg-white",
                      style: {
                        boxShadow: `0 0 ${dividerGlowSpread}px rgba(15, 23, 42, ${dividerGlowOpacity})`
                      }
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 md:w-12 md:h-12 bg-white rounded-full shadow-2xl border border-slate-200 flex items-center justify-center text-indigo-600 absolute", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, { className: "w-4 h-4 md:w-6 md:h-6" }) })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "div",
              {
                className: `absolute bottom-5 right-5 z-30 rounded-full border border-brand/20 bg-white/90 px-3 py-1.5 text-[10px] md:text-xs font-semibold tracking-wide text-brand-deep shadow-md transition-all duration-500 ${finalChipVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`,
                children: "Decision-ready in 14s"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 md:mt-6 px-1 sm:px-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex justify-between text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-widest text-text-muted pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-1 md:gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3 h-3 md:w-4 md:h-4 rotate-180" }),
          " The Old Way"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex items-center gap-1 md:gap-2 text-brand-deep", children: [
          "The Insightfy Way ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3 h-3 md:w-4 md:h-4" })
        ] })
      ] }) })
    ] });
  };

  // .design-sync/previews/BeforeAfterSlider.tsx
  var import_jsx_runtime2 = __toESM(require_react_shim());
  var Middle = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "bg-white py-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BeforeAfterSlider, { progress: 0.5, draggable: true }) });
  var ShowingAfter = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "bg-white py-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BeforeAfterSlider, { progress: 0.8, draggable: true }) });
  var ShowingBefore = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "bg-white py-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BeforeAfterSlider, { progress: 0.2, draggable: true }) });
  return __toCommonJS(BeforeAfterSlider_exports);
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
lucide-react/dist/esm/icons/activity.js:
lucide-react/dist/esm/icons/arrow-right.js:
lucide-react/dist/esm/icons/grip-vertical.js:
lucide-react/dist/esm/icons/shield-check.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/icons/table.js:
lucide-react/dist/esm/icons/trending-up.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v1.8.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
