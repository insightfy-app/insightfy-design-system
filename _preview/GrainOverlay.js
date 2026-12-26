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

  // .design-sync/previews/GrainOverlay.tsx
  var GrainOverlay_exports = {};
  __export(GrainOverlay_exports, {
    OverBrandGradient: () => OverBrandGradient,
    OverDarkSection: () => OverDarkSection
  });
  init_define_import_meta_env();

  // packages/insightfy-ui/dist/index.js
  init_define_import_meta_env();
  var import_react = __toESM(require_react_shim());
  var import_jsx_runtime = __toESM(require_react_shim());
  var GRAIN_TEXTURE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
  var GrainOverlay = ({ className }) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "div",
      {
        "aria-hidden": true,
        className: `pointer-events-none absolute inset-0${className ? ` ${className}` : ""}`,
        style: {
          backgroundImage: GRAIN_TEXTURE,
          backgroundRepeat: "repeat",
          backgroundSize: "140px 140px",
          opacity: 0.04,
          mixBlendMode: "overlay"
        }
      }
    );
  };
  var GrainOverlay_default = GrainOverlay;

  // .design-sync/previews/GrainOverlay.tsx
  var import_jsx_runtime2 = __toESM(require_react_shim());
  var OverDarkSection = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative rounded-2xl overflow-hidden", style: { background: "#0B0A1A", minHeight: 160 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GrainOverlay_default, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative z-10 flex flex-col items-center justify-center p-8 h-full min-h-[160px] gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-white/60 text-xs font-semibold uppercase tracking-widest", children: "Grain texture overlay" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-white text-lg font-semibold", children: "Premium dark surface" })
    ] })
  ] });
  var OverBrandGradient = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      className: "relative rounded-2xl overflow-hidden",
      style: {
        background: "linear-gradient(135deg, #1B1955 0%, #2493AE 50%, #2BE8A8 100%)",
        minHeight: 160
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GrainOverlay_default, {}),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "relative z-10 flex items-center justify-center p-8 h-full min-h-[160px]", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-white/80 text-base font-semibold", children: "Subtle grain over gradient" }) })
      ]
    }
  );
  return __toCommonJS(GrainOverlay_exports);
})();
