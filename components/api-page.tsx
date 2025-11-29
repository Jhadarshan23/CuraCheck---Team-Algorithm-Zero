"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy, Check } from "lucide-react"

const codeExamples = {
  javascript: `const response = await fetch('https://api.curacheck.com/verify', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    claim: 'Vitamin C prevents the flu',
    language: 'en'
  })
});

const result = await response.json();
console.log(result.verdict, result.confidence);`,

  python: `import requests

response = requests.post(
    'https://api.curacheck.com/verify',
    headers={
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json',
    },
    json={
        'claim': 'Vitamin C prevents the flu',
        'language': 'en'
    }
)

result = response.json()
print(f"Verdict: {result['verdict']}, Confidence: {result['confidence']}")`,

  curl: `curl -X POST https://api.curacheck.com/verify \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "claim": "Vitamin C prevents the flu",
    "language": "en"
  }'`,
}

export default function APIPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [apiKey, setApiKey] = useState("ck_live_1a2b3c4d5e6f7g8h9i0j")
  const [showApiKey, setShowApiKey] = useState(false)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">API Documentation</h1>
        <p className="text-foreground/60 mt-1">
          Integrate CuraCheck's medical claim verification into your application
        </p>
      </div>

      {/* API Key Section */}
      <Card className="border-accent/30 bg-gradient-to-br from-primary/10 to-accent/10">
        <CardHeader>
          <CardTitle>Your API Key</CardTitle>
          <CardDescription>Keep this secret. Never share your API key in client-side code.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1 flex items-center gap-2 bg-card rounded-lg px-4 py-3 border border-border">
              <span className="font-mono text-sm">{showApiKey ? apiKey : "•".repeat(apiKey.length)}</span>
            </div>
            <Button variant="outline" size="sm" onClick={() => copyToClipboard(apiKey, "api-key")}>
              {copiedCode === "api-key" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowApiKey(!showApiKey)}>
              {showApiKey ? "Hide" : "Show"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Usage Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        {[
          { label: "API Calls This Month", value: "2,847", limit: "50,000" },
          { label: "Rate Limit", value: "100", unit: "req/min" },
          { label: "Average Response Time", value: "245", unit: "ms" },
          { label: "Uptime", value: "99.99%", unit: "" },
        ].map((stat, idx) => (
          <Card key={idx} className="border-border/50">
            <CardContent className="pt-6">
              <p className="text-sm text-foreground/60 mb-2">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">{stat.value}</span>
                <span className="text-xs text-foreground/50">{stat.unit || ""}</span>
              </div>
              {stat.limit && <p className="text-xs text-foreground/50 mt-1">Limit: {stat.limit}</p>}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Code Examples */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Quick Start</CardTitle>
          <CardDescription>Choose your preferred language to get started</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="javascript" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="javascript">JavaScript</TabsTrigger>
              <TabsTrigger value="python">Python</TabsTrigger>
              <TabsTrigger value="curl">cURL</TabsTrigger>
            </TabsList>

            {Object.entries(codeExamples).map(([lang, code]) => (
              <TabsContent key={lang} value={lang} className="space-y-4">
                <div className="relative bg-slate-950 rounded-lg overflow-hidden border border-border">
                  <div className="flex justify-between items-center px-4 py-3 border-b border-border/50">
                    <Badge variant="secondary" className="font-mono text-xs">
                      {lang}
                    </Badge>
                    <Button size="sm" variant="ghost" onClick={() => copyToClipboard(code, lang)}>
                      {copiedCode === lang ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                  <pre className="p-4 overflow-x-auto text-sm text-slate-200 font-mono">
                    <code>{code}</code>
                  </pre>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* API Endpoints */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>API Endpoints</CardTitle>
          <CardDescription>Main endpoints for claim verification and management</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            {
              method: "POST",
              endpoint: "/verify",
              description: "Verify a medical claim and get results",
              params: ["claim (string)", "language (string, optional)"],
            },
            {
              method: "GET",
              endpoint: "/verify/:id",
              description: "Get results for a previously verified claim",
              params: ["id (string)"],
            },
            {
              method: "GET",
              endpoint: "/status",
              description: "Check API health and status",
              params: [],
            },
            {
              method: "GET",
              endpoint: "/usage",
              description: "Get your current API usage statistics",
              params: [],
            },
          ].map((endpoint, idx) => (
            <div key={idx} className="border border-border rounded-lg p-4">
              <div className="flex items-start gap-4">
                <Badge
                  className={
                    endpoint.method === "POST"
                      ? "bg-blue-500/10 text-blue-700 dark:text-blue-400"
                      : "bg-green-500/10 text-green-700 dark:text-green-400"
                  }
                >
                  {endpoint.method}
                </Badge>
                <div className="flex-1">
                  <h4 className="font-mono font-semibold text-sm mb-1">{endpoint.endpoint}</h4>
                  <p className="text-sm text-foreground/70 mb-2">{endpoint.description}</p>
                  {endpoint.params.length > 0 && (
                    <p className="text-xs text-foreground/60">Parameters: {endpoint.params.join(", ")}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Response Format */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Response Format</CardTitle>
          <CardDescription>Standard response structure for verification requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative bg-slate-950 rounded-lg overflow-hidden border border-border">
            <div className="flex justify-between items-center px-4 py-3 border-b border-border/50">
              <Badge variant="secondary" className="font-mono text-xs">
                JSON
              </Badge>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  copyToClipboard(
                    JSON.stringify(
                      {
                        id: "ck_123abc",
                        claim: "Garlic cures cancer",
                        verdict: "partly-true",
                        confidence: 0.87,
                        explanation: "While garlic contains compounds...",
                        sources: [{ name: "NIH", url: "https://cancer.gov", relevance: 0.95 }],
                      },
                      null,
                      2,
                    ),
                    "response",
                  )
                }
              >
                {copiedCode === "response" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <pre className="p-4 overflow-x-auto text-sm text-slate-200 font-mono">
              <code>
                {JSON.stringify(
                  {
                    id: "ck_123abc",
                    claim: "Garlic cures cancer",
                    verdict: "partly-true",
                    confidence: 0.87,
                    explanation: "While garlic contains compounds...",
                    sources: [{ name: "NIH", url: "https://cancer.gov", relevance: 0.95 }],
                  },
                  null,
                  2,
                )}
              </code>
            </pre>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
