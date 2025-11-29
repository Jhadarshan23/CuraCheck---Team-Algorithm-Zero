"use client"

import Footer from "@/components/footer"
import APIPage from "@/components/api-page"

export default function APIPageRoute() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-8 pb-16">
        <APIPage />
      </main>
      <Footer />
    </div>
  )
}
