import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Brain, BookOpen, Zap } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Real-Time Verification",
    description: "Get instant analysis of medical claims with confidence scores backed by scientific research.",
  },
  {
    icon: BookOpen,
    title: "Trusted Medical Sources",
    description: "Powered by WHO, CDC, PubMed, NIH, and peer-reviewed medical databases worldwide.",
  },
  {
    icon: Brain,
    title: "Advanced AI Analysis",
    description: "Natural Language Processing + fact-checking algorithm trained on millions of medical studies.",
  },
  {
    icon: Shield,
    title: "Multi-Platform Support",
    description: "Browser extension, web app, and chatbot integration across all your favorite platforms.",
  },
]

export default function Features() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold">Why CuraCheck?</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Comprehensive tools designed for healthcare professionals and informed citizens
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <Card key={idx} className="border-border/50 hover:border-accent/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
