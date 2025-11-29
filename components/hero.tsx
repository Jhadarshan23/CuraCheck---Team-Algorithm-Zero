"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Zap } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 gradient-healthcare opacity-40" />

      {/* Animated blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">AI-Powered Verification</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-balance">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Medical Claims
                </span>{" "}
                Verified in Real Time
              </h1>

              <p className="text-lg text-foreground/70 text-pretty max-w-xl">
                Stop medical misinformation before it spreads. CuraCheck uses advanced AI and trusted medical sources to
                verify health claims instantly.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/checker">
                <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">
                  Try Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-primary">10M+</div>
                <p className="text-sm text-foreground/60">Claims Verified</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">99.2%</div>
                <p className="text-sm text-foreground/60">Accuracy Rate</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary">50+</div>
                <p className="text-sm text-foreground/60">Medical Sources</p>
              </div>
            </div>
          </div>

          {/* Right content - Illustration placeholder */}
          <div className="relative h-96 lg:h-full min-h-96 rounded-2xl overflow-hidden gradient-healthcare border border-accent/20">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-48 h-48">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full blur-2xl animate-pulse" />
                <div className="absolute inset-4 border-2 border-primary/40 rounded-full" />
                <div className="absolute inset-8 border border-accent/40 rounded-full" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield className="w-24 h-24 text-primary/60" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
