const DEFAULT_API_BASE_URL = "http://localhost:8000/api"

export interface AnalyzeResponse {
  id: string
  claim: string
  verdict: "true" | "false" | "partly-true" | "unverified"
  confidence: number
  explanation: string
  entities: Record<string, string[]>
  sources: Array<{
    name: string
    url: string
    relevance?: number
  }>
  processing_time?: string
  processing_time_ms?: number
  timestamp?: string
}

const REQUEST_TIMEOUT_MS =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_TIMEOUT_MS
    ? Number(process.env.NEXT_PUBLIC_API_TIMEOUT_MS)
    : 90000

const getApiBaseUrl = () => process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? DEFAULT_API_BASE_URL

export async function analyzeClaim(claim: string): Promise<AnalyzeResponse> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(`${getApiBaseUrl()}/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ claim }),
      signal: controller.signal,
    })

    const payload = await safeJson(response)

    if (!response.ok) {
      const message =
        typeof payload === "object" && payload && "detail" in payload
          ? String(payload.detail)
          : `Verification failed with status ${response.status}`
      throw new Error(message)
    }

    return normalizeResponse(payload)
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
    throw new Error(
      "The verification service is still working on your claim. Please wait a moment and try again.",
    )
    }
    throw new Error(
      error instanceof Error ? error.message : "Unable to reach the verification service. Please try again later.",
    )
  } finally {
    clearTimeout(timeoutId)
  }
}

async function safeJson(response: Response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

function normalizeResponse(data: any): AnalyzeResponse {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid response from verification service.")
  }

  return {
    id: String(data.id ?? ""),
    claim: String(data.claim ?? ""),
    verdict: data.verdict ?? "unverified",
    confidence: Number(data.confidence ?? 0),
    explanation: String(data.explanation ?? "No explanation available."),
    entities: data.entities ?? {},
    sources: Array.isArray(data.sources) ? data.sources : [],
    processing_time:
      data.processing_time ??
      (typeof data.processing_time_ms === "number" ? `${(data.processing_time_ms / 1000).toFixed(2)}s` : undefined),
    processing_time_ms: data.processing_time_ms,
    timestamp: data.timestamp,
  }
}

