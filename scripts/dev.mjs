import { spawn } from "node:child_process"
import { setTimeout as delay } from "node:timers/promises"
import { fileURLToPath } from "node:url"
import path from "node:path"

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const server = spawn("go", ["run", "."], {
  cwd: path.join(projectRoot, "server"),
  stdio: "inherit",
})

let vite
let stopping = false

function stop(signal = "SIGTERM") {
  if (stopping) return
  stopping = true
  server.kill(signal)
  vite?.kill(signal)
}

process.on("SIGINT", () => stop("SIGINT"))
process.on("SIGTERM", () => stop("SIGTERM"))

server.on("error", (error) => {
  console.error("Could not start the Go server. Make sure Go is installed.", error)
  process.exitCode = 1
  stop()
})

server.on("exit", (code) => {
  if (stopping) return
  stopping = true
  vite?.kill("SIGTERM")
  process.exitCode = code ?? 1
})

async function waitForServer() {
  const deadline = Date.now() + 60_000
  while (!stopping && Date.now() < deadline) {
    try {
      const response = await fetch("http://127.0.0.1:3000/api/health")
      if (response.ok) return
    } catch {
      await delay(300)
    }
  }

  if (!stopping) {
    console.error("Go server did not become ready within 60 seconds.")
    process.exitCode = 1
    stop()
  }
}

await waitForServer()
if (stopping) process.exit(process.exitCode ?? 1)

vite = spawn("npm", ["run", "dev:vite"], {
  cwd: projectRoot,
  stdio: "inherit",
})

vite.on("error", (error) => {
  console.error("Could not start Vite.", error)
  process.exitCode = 1
  stop()
})

vite.on("exit", (code) => {
  if (stopping) return
  stopping = true
  server.kill("SIGTERM")
  process.exitCode = code ?? 1
})
