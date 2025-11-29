import { Card } from "@/components/ui/card"

const partners = [
  { name: "WHO", initials: "WHO" },
  { name: "CDC", initials: "CDC" },
  { name: "PubMed", initials: "PM" },
  { name: "NIH", initials: "NIH" },
  { name: "Mayo Clinic", initials: "MC" },
  { name: "Johns Hopkins", initials: "JH" },
]

export default function Partners() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold">Trusted by Leading Health Organizations</h2>
          <p className="text-foreground/70">
            Powered by peer-reviewed research from the world's most respected medical institutions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((partner, idx) => (
            <Card
              key={idx}
              className="border-border/50 hover:border-accent/50 transition-all hover:glow-accent cursor-pointer group"
            >
              <div className="h-24 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm font-bold text-primary group-hover:text-accent transition-colors">
                    {partner.initials}
                  </div>
                  <div className="text-xs text-foreground/60 mt-1">{partner.name}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
