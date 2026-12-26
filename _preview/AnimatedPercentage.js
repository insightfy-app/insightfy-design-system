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

  // .design-sync/previews/AnimatedPercentage.tsx
  var AnimatedPercentage_exports = {};
  __export(AnimatedPercentage_exports, {
    ActiveCountUp: () => ActiveCountUp,
    Immediate: () => Immediate,
    Inactive: () => Inactive
  });
  init_define_import_meta_env();

  // packages/insightfy-ui/dist/index.js
  init_define_import_meta_env();
  var import_react = __toESM(require_react_shim());
  var import_jsx_runtime = __toESM(require_react_shim());
  var AnimatedPercentage = ({
    target,
    active,
    duration = 1500,
    immediate = false
  }) => {
    const [val, setVal] = (0, import_react.useState)(0);
    const displayedVal = immediate ? active ? target : 0 : val;
    (0, import_react.useEffect)(() => {
      if (immediate) {
        return;
      }
      if (active) {
        const start = performance.now();
        let frame;
        const tick = (now) => {
          const prog = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - prog, 4);
          setVal(target * ease);
          if (prog < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
      } else {
        setVal(0);
      }
    }, [active, target, duration, immediate]);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: displayedVal.toFixed(1) });
  };
  var AnimatedPercentage_default = AnimatedPercentage;

  // .design-sync/previews/AnimatedPercentage.tsx
  var import_jsx_runtime2 = __toESM(require_react_shim());
  var ActiveCountUp = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col items-center justify-center gap-1 p-10 bg-white", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-5xl font-semibold tabular-nums text-ink", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AnimatedPercentage_default, { target: 94.7, active: true }),
      "%"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-sm text-text-muted", children: "accuracy rate" })
  ] });
  var Inactive = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col items-center justify-center gap-1 p-10 bg-white", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-5xl font-semibold tabular-nums text-text-muted", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AnimatedPercentage_default, { target: 94.7, active: false }),
      "%"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-sm text-text-muted", children: "pre-reveal state" })
  ] });
  var Immediate = () => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center justify-center gap-8 p-10 bg-white", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col items-center gap-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-4xl font-semibold tabular-nums text-ink", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AnimatedPercentage_default, { target: 73.2, active: true, immediate: true }),
        "%"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-xs text-text-muted", children: "conversion lift" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col items-center gap-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-4xl font-semibold tabular-nums text-brand-deep", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AnimatedPercentage_default, { target: 12.5, active: true, immediate: true }),
        "x"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-xs text-text-muted", children: "ROI multiplier" })
    ] })
  ] });
  return __toCommonJS(AnimatedPercentage_exports);
})();
