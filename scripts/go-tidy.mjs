import { existsSync, mkdirSync, renameSync } from "node:fs"
import os from "node:os"
import path from "node:path"
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dependenciesPath = path.join(projectRoot, "node_modules")
const hiddenDependenciesPath = path.join(projectRoot, "_node_modules_go_tidy")
const goCachePath = process.env.GOCACHE || path.join(os.tmpdir(), "conquest-school-go-cache")
const goModuleCachePath = process.env.GOMODCACHE || path.join(os.tmpdir(), "conquest-school-go-mod-cache")

if (existsSync(hiddenDependenciesPath)) {
  console.error(`Remove or rename ${hiddenDependenciesPath} before running Go tidy.`)
  process.exit(1)
}

let dependenciesHidden = false

try {
  if (existsSync(dependenciesPath)) {
    renameSync(dependenciesPath, hiddenDependenciesPath)
    dependenciesHidden = true
  }

  mkdirSync(goCachePath, { recursive: true })
  mkdirSync(goModuleCachePath, { recursive: true })
  const result = spawnSync("go", ["mod", "tidy"], {
    cwd: projectRoot,
    env: { ...process.env, GOCACHE: goCachePath, GOMODCACHE: goModuleCachePath },
    stdio: "inherit",
  })

  if (result.error) throw result.error
  process.exitCode = result.status ?? 1
} catch (error) {
  console.error("Go module tidy failed.", error)
  process.exitCode = 1
} finally {
  if (dependenciesHidden) {
    renameSync(hiddenDependenciesPath, dependenciesPath)
  }
}
