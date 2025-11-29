"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Mail } from "lucide-react"

export default function Newsletter() {
  return (
    <section className="py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-accent/30 bg-gradient-to-br from-primary/10 to-accent/10 p-8 md:p-12">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/20">
              <Mail className="w-6 h-6 text-accent" />
            </div>

            <h2 className="text-3xl font-bold">Stay Updated</h2>
            <p className="text-foreground/70">
              Get notified about trending health claims and medical misinformation alerts.
            </p>

            <div className="flex flex-col sm:flex-row gap-2 pt-4">
              <Input type="email" placeholder="Enter your email" className="flex-1 bg-background/50 border-border" />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
