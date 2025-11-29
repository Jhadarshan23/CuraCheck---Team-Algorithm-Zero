import { Card, CardContent } from "@/components/ui/card"

const steps = [
  {
    number: 1,
    title: "Enter Your Claim",
    description: "Paste any health claim, symptom, or medical statement you want to verify.",
  },
  {
    number: 2,
    title: "AI Analysis",
    description: "Our AI analyzes the claim against millions of peer-reviewed medical sources.",
  },
  {
    number: 3,
    title: "Get Results",
    description: "Receive a detailed verdict with confidence score and source citations.",
  },
  {
    number: 4,
    title: "Share & Learn",
    description: "Share results with friends or learn more with trusted medical resources.",
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold">How It Works</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">Four simple steps to verify any medical claim</p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-accent to-primary/0" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                <Card className="border-border/50">
                  <CardContent className="pt-8">
                    <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center border-4 border-background">
                      <span className="text-primary-foreground font-bold">{step.number}</span>
                    </div>
                    <div className="space-y-2 pt-6">
                      <h3 className="font-bold text-lg">{step.title}</h3>
                      <p className="text-sm text-foreground/70">{step.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
