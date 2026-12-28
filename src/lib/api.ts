const configuredApiBase = import.meta.env.VITE_API_BASE_URL?.trim()
const apiBase = (configuredApiBase || "/api").replace(/\/+$/, "")

export type HealthResponse = {
  status: "ok"
}

export async function checkServerHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const response = await fetch(`${apiBase}/health`, {
    headers: { Accept: "application/json" },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Server health check failed (${response.status})`)
  }

  return response.json() as Promise<HealthResponse>
}
