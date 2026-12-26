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
      function jsxs3(t, p, k) {
        return R.createElement.apply(R, [t, np(p, k)].concat(p.children));
      }
      module.exports = R;
      module.exports.jsx = jsx3;
      module.exports.jsxs = jsxs3;
      module.exports.jsxDEV = function(t, p, k, s) {
        return (s ? jsxs3 : jsx3)(t, p, k);
      };
      module.exports.Fragment = R.Fragment;
    }
  });

  // .design-sync/previews/InsightfyLogo.tsx
  var InsightfyLogo_exports = {};
  __export(InsightfyLogo_exports, {
    BrandLockup: () => BrandLockup,
    GradientDark: () => GradientDark,
    GradientLight: () => GradientLight,
    Mono: () => Mono
  });
  init_define_import_meta_env();

  // packages/insightfy-ui/dist/index.js
  init_define_import_meta_env();
  var import_react = __toESM(require_react_shim());
  var import_jsx_runtime = __toESM(require_react_shim());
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

  // .design-sync/previews/InsightfyLogo.tsx
  var import_jsx_runtime2 = __toESM(require_react_shim());
  var GradientLight = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center p-10 bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(InsightfyLogo, { className: "w-24 h-24", variant: "gradient", tone: "light", gradientId: "prev-grad-light" }) });
  var GradientDark = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center p-10 rounded-2xl", style: { background: "#0B0A1A" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(InsightfyLogo, { className: "w-24 h-24", variant: "gradient", tone: "dark", gradientId: "prev-grad-dark" }) });
  var Mono = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center p-10 bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(InsightfyLogo, { className: "w-24 h-24", variant: "mono", style: { color: "#1B1955" } }) });
  var BrandLockup = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-3 px-10 py-8 bg-white", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(InsightfyLogo, { className: "w-10 h-10", variant: "gradient", tone: "light", gradientId: "prev-lockup" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-2xl font-semibold tracking-tight", style: { color: "#1B1A2E" }, children: "Insightfy" })
  ] });
  return __toCommonJS(InsightfyLogo_exports);
})();
