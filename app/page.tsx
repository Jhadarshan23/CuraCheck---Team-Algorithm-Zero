"use client"
import Footer from "@/components/footer"
import Hero from "@/components/hero"
import Features from "@/components/features"
import HowItWorks from "@/components/how-it-works"
import Partners from "@/components/partners"
import Newsletter from "@/components/newsletter"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Partners />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
