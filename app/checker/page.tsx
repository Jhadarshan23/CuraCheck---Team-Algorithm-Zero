"use client"

import { useState } from "react"
import Footer from "@/components/footer"
import ClaimCheckerHero from "@/components/claim-checker-hero"
import ClaimChecker from "@/components/claim-checker"

export default function CheckerPage() {
  const [results, setResults] = useState(null)

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-8 pb-16">
        <ClaimCheckerHero />
        <ClaimChecker onResults={setResults} />
      </main>
      <Footer />
    </div>
  )
}
