"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Loader2,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ExternalLink,
  AlertTriangle,
  RefreshCcw,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { analyzeClaim, type AnalyzeResponse } from "@/lib/api"

type VerificationResult = AnalyzeResponse
type Verdict = VerificationResult["verdict"]

interface ClaimCheckerProps {
  onResults?: (results: VerificationResult | null) => void
}

export default function ClaimChecker({ onResults }: ClaimCheckerProps) {
  const [claim, setClaim] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<VerificationResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleVerify = async () => {
    if (!claim.trim()) return

    setLoading(true)
    setError(null)

    try {
      const apiResult = await analyzeClaim(claim.trim())
      setResult(apiResult)
      onResults?.(apiResult)
    } catch (err) {
      console.error(err)
      setResult(null)
      onResults?.(null)
      setError(
        err instanceof Error
          ? err.message
          : "Unable to verify claim. Please try again in a few moments.",
      )
    } finally {
      setLoading(false)
    }
  }

  const verdictConfig = {
    true: {
      label: "Verified True",
      color: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/30",
      icon: CheckCircle2,
    },
    false: {
      label: "Verified False",
      color: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/30",
      icon: AlertCircle,
    },
    "partly-true": {
      label: "Partly True",
      color: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30",
      icon: AlertCircle,
    },
    unverified: {
      label: "Unverified",
      color: "bg-slate-500/10 text-slate-700 dark:text-slate-400 border-slate-500/30",
      icon: HelpCircle,
    },
  }

  const currentVerdict = result ? verdictConfig[result.verdict] : null
  const VerdictIcon = currentVerdict?.icon

  const entityEntries = result
    ? Object.entries(result.entities ?? {}).filter(([, values]) => values && values.length > 0)
    : []

  const formattedProcessingTime =
    result?.processing_time ??
    (result?.processing_time_ms ? `${(result.processing_time_ms / 1000).toFixed(2)}s` : null)

  const showEmptyState = !result && !loading && !error

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Input Section */}
      <Card className="border-border/50 overflow-hidden">
        <CardHeader className="pb-6">
          <CardTitle className="text-2xl">Check a Claim</CardTitle>
          <CardDescription>Paste any health claim, symptom, or medical statement you want to verify</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Input
              placeholder="e.g., 'Garlic cures cancer' or 'Vitamin C prevents the flu'"
              value={claim}
              onChange={(e) => setClaim(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleVerify()}
              className="pr-12 py-6 text-base bg-muted/50 border-border"
              disabled={loading}
            />
            <button
              onClick={handleVerify}
              disabled={loading || !claim.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-accent hover:text-accent/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
            </button>
          </div>

          <Button
            onClick={handleVerify}
            disabled={loading || !claim.trim()}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing your claim...
              </>
            ) : (
              "Verify Claim"
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Error State */}
      {error && (
        <Card className="border-red-200 bg-red-50/50 dark:bg-red-500/10">
          <CardContent className="py-6 flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-red-500 mt-1" />
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-red-600 dark:text-red-300">Unable to verify claim</p>
                <p className="text-sm text-red-600/80 dark:text-red-100/80">{error}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setError(null)}>
                  Dismiss
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  className="gap-2"
                  onClick={handleVerify}
                  disabled={!claim.trim() || loading}
                >
                  <RefreshCcw className="w-4 h-4" />
                  Retry
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Loading indicator */}
      {loading && (
        <Card className="border-border/50 animate-pulse">
          <CardContent className="py-10 text-center space-y-3">
            <Loader2 className="w-10 h-10 mx-auto text-accent animate-spin" />
            <p className="text-lg font-medium">Analyzing your claim...</p>
            <p className="text-sm text-muted-foreground">
              Connecting to medical sources and running AI verification
            </p>
          </CardContent>
        </Card>
      )}

      {/* Results Section */}
      {result && !loading && (
        <div className="space-y-6 animate-in fade-in duration-500">
          {/* Verdict Card */}
          <Card className={cn("border-2", verdictConfig[result.verdict].color)}>
            <CardContent className="pt-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex items-start gap-4 flex-1">
                  {VerdictIcon && <VerdictIcon className="w-8 h-8 mt-1 flex-shrink-0" />}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <Badge className={cn("font-semibold", verdictConfig[result.verdict].color)}>
                        {verdictConfig[result.verdict].label}
                      </Badge>
                      {formattedProcessingTime && (
                        <Badge variant="outline" className="text-xs">
                          {formattedProcessingTime} processing
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm mb-4 text-foreground/70">
                      Your claim: <span className="font-medium text-foreground">"{result.claim}"</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <ConfidenceDial value={result.confidence} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Details Tabs */}
          <Tabs defaultValue="explanation" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="explanation">Explanation</TabsTrigger>
              <TabsTrigger value="sources">Verified Sources</TabsTrigger>
            </TabsList>

            <TabsContent value="explanation" className="space-y-4">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Why This Result?</CardTitle>
                  <CardDescription>AI-generated summary with cited medical sources</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-foreground/80 leading-relaxed">{result.explanation}</p>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm uppercase tracking-wide text-foreground/60">
                      Medical Entities Detected
                    </h4>

                    {entityEntries.length > 0 ? (
                      <div className="grid sm:grid-cols-2 gap-3">
                        {entityEntries.map(([category, values]) => (
                          <div
                            key={category}
                            className="rounded-lg border border-border/60 bg-muted/30 p-3 space-y-1"
                          >
                            <p className="text-xs uppercase tracking-wide text-foreground/60">{category}</p>
                            <p className="text-sm font-medium text-foreground">{values.join(", ")}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No specific medical entities detected in this claim.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sources" className="space-y-4">
              {result.sources.length > 0 ? (
                <div className="space-y-3">
                  {result.sources.map((source, idx) => (
                    <Card key={`${source.name}-${idx}`} className="border-border/50 hover:border-accent/50 transition-colors">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{source.name}</h4>
                            {source.relevance !== undefined && (
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-foreground/60">Relevance</span>
                                <div className="flex-1 h-1.5 bg-muted rounded-full max-w-xs overflow-hidden">
                                  <div
                                    className="h-full bg-accent transition-all"
                                    style={{ width: `${Math.round((source.relevance ?? 0) * 100)}%` }}
                                  />
                                </div>
                                <span className="text-xs font-medium text-accent">
                                  {Math.round((source.relevance ?? 0) * 100)}%
                                </span>
                              </div>
                            )}
                          </div>
                          {source.url && (
                            <Button asChild variant="ghost" size="sm" className="text-accent hover:text-accent/80">
                              <a href={source.url} target="_blank" rel="noreferrer">
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="border-dashed border-border/60 bg-muted/20">
                  <CardContent className="py-8 text-center text-sm text-muted-foreground">
                    No sources were returned for this claim.
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      )}

      {/* Empty State */}
      {showEmptyState && (
        <Card className="border-border/50 bg-muted/20 p-8 text-center">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-foreground/60">Enter a health claim above to get started with real-time verification</p>
        </Card>
      )}
    </div>
  )
}

function ConfidenceDial({ value }: { value: number }) {
  const percentage = Math.round(value * 100)

  return (
    <div className="relative w-28 h-28">
      <div
        className="w-full h-full rounded-full border-4 border-border flex items-center justify-center"
        style={{
          background: `conic-gradient(var(--color-accent) ${percentage * 3.6}deg, var(--color-muted) 0deg)`,
        }}
      >
        <div className="w-20 h-20 rounded-full bg-background flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-foreground">{percentage}%</span>
          <span className="text-xs uppercase tracking-wide text-muted-foreground">Confidence</span>
        </div>
      </div>
    </div>
  )
}
