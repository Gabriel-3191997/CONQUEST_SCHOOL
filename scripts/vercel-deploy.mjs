import os from "node:os"
import path from "node:path"
import { mkdirSync } from "node:fs"
import { spawnSync } from "node:child_process"

const goCacheRoot = path.join(os.tmpdir(), "conquest-school-vercel-go")
const goBuildCache = process.env.GOCACHE || path.join(goCacheRoot, "build")
const goModuleCache = process.env.GOMODCACHE || path.join(goCacheRoot, "modules")
const command = process.platform === "win32" ? "vercel.cmd" : "vercel"

mkdirSync(goBuildCache, { recursive: true })
mkdirSync(goModuleCache, { recursive: true })

const result = spawnSync(command, ["deploy", ...process.argv.slice(2)], {
  cwd: process.cwd(),
  env: {
    ...process.env,
    GOCACHE: goBuildCache,
    GOMODCACHE: goModuleCache,
  },
  shell: process.platform === "win32",
  stdio: "inherit",
})

if (result.error) {
  console.error("Could not start the Vercel CLI.", result.error)
}

process.exitCode = result.status ?? 1
