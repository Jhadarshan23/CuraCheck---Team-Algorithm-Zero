"use client"

import Footer from "@/components/footer"
import Dashboard from "@/components/dashboard"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-8 pb-16">
        <Dashboard />
      </main>
      <Footer />
    </div>
  )
}
