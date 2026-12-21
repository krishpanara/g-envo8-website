// Shim around @next/swc-wasm-nodejs, loaded via NEXT_TEST_WASM_DIR by scripts/next.mjs.
// Next.js 16.5 passes `color: boolean` to codeFrameColumns, but the WASM build expects
// the enum "None" | "Error" | "Warning" | "Info". Without this, dev-time error reporting
// crashes with "invalid type: boolean, expected enum CodeFrameColorMode".
/* eslint-disable @typescript-eslint/no-require-imports */
const real = require("@next/swc-wasm-nodejs/wasm.js")

exports.codeFrameColumns = function codeFrameColumns(source, location, options) {
  if (options) {
    // Also drop undefined keys (e.g. maxWidth when stdout is not a TTY): serde rejects them.
    options = Object.fromEntries(Object.entries(options).filter(([, v]) => v !== undefined && v !== null))
    if (typeof options.color === "boolean") options.color = options.color ? "Error" : "None"
  }
  return real.codeFrameColumns(source, location, options)
}
exports.expandNextJsTemplate = real.expandNextJsTemplate
exports.mdxCompile = real.mdxCompile
exports.mdxCompileSync = real.mdxCompileSync
exports.minify = real.minify
exports.minifySync = real.minifySync
exports.parse = real.parse
exports.parseSync = real.parseSync
exports.transform = real.transform
exports.transformSync = real.transformSync
