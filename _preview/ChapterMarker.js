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

  // .design-sync/previews/ChapterMarker.tsx
  var ChapterMarker_exports = {};
  __export(ChapterMarker_exports, {
    DarkCentered: () => DarkCentered,
    DarkLeft: () => DarkLeft,
    LightCentered: () => LightCentered,
    LightLeft: () => LightLeft
  });
  init_define_import_meta_env();

  // packages/insightfy-ui/dist/index.js
  init_define_import_meta_env();
  var import_react = __toESM(require_react_shim());
  var import_jsx_runtime = __toESM(require_react_shim());
  function ChapterMarker({
    number,
    label,
    tone = "light",
    align = "center",
    className = "",
    ...rest
  }) {
    const numberColor = tone === "dark" ? "text-brand-soft" : "text-brand-deep";
    const labelColor = tone === "dark" ? "text-indigo-300/80" : "text-text-muted";
    const ruleColor = tone === "dark" ? "bg-brand-soft/30" : "bg-brand-deep/25";
    const justify = align === "center" ? "justify-center" : "justify-start";
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: `flex items-center ${justify} gap-3 md:gap-4 ${className}`,
        role: "doc-subtitle",
        "aria-label": `Chapter ${number}: ${label}`,
        ...rest,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `font-display text-base md:text-lg leading-none ${numberColor}`, children: number }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-px w-8 md:w-12 ${ruleColor}`, "aria-hidden": true }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "span",
            {
              className: `text-[10px] md:text-[11px] font-semibold uppercase ${labelColor}`,
              style: { letterSpacing: "0.24em" },
              children: label
            }
          )
        ]
      }
    );
  }
  var ChapterMarker_default = ChapterMarker;

  // .design-sync/previews/ChapterMarker.tsx
  var import_jsx_runtime2 = __toESM(require_react_shim());
  var LightCentered = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center p-10 bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ChapterMarker_default, { number: "01", label: "The Problem", tone: "light", align: "center" }) });
  var LightLeft = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-start p-10 bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ChapterMarker_default, { number: "02", label: "Our Approach", tone: "light", align: "left" }) });
  var DarkCentered = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-center justify-center p-10 rounded-2xl", style: { background: "#0B0A1A" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ChapterMarker_default, { number: "03", label: "The Impact", tone: "dark", align: "center" }) });
  var DarkLeft = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-start p-10 rounded-2xl", style: { background: "#0B0A1A" }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ChapterMarker_default, { number: "04", label: "Results", tone: "dark", align: "left" }) });
  return __toCommonJS(ChapterMarker_exports);
})();
