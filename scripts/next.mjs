// Runs the Next.js CLI, falling back to the WebAssembly SWC compiler when the
// native binary cannot be loaded (e.g. blocked by Windows Application Control).
// Usage: node scripts/next.mjs <dev|build|start> [...args]
import { spawn } from "node:child_process"
import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

const require = createRequire(import.meta.url)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const args = process.argv.slice(2)
const env = { ...process.env }

function nativeSwcLoads() {
  if (process.platform !== "win32" || process.arch !== "x64") return true
  try {
    require("@next/swc-win32-x64-msvc")
    return true
  } catch {
    return false
  }
}

if (!nativeSwcLoads()) {
  // Shim dir re-exports @next/swc-wasm-nodejs with a codeFrameColumns fix.
  const wasmDir = path.join(root, "scripts", "swc-wasm")
  env.NEXT_TEST_WASM_DIR = wasmDir.split(path.sep).join("/")
  // Turbopack requires the native binary; webpack works with WASM SWC.
  if ((args[0] === "dev" || args[0] === "build") && !args.includes("--webpack")) args.push("--webpack")
  console.warn("⚠ Native SWC binary is blocked on this machine — using WASM SWC + webpack (slower).")
}

const nextBin = require.resolve("next/dist/bin/next")
const child = spawn(process.execPath, [nextBin, ...args], { stdio: "inherit", env, cwd: root })
child.on("exit", (code, signal) => (signal ? process.kill(process.pid, signal) : process.exit(code ?? 0)))
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig))
