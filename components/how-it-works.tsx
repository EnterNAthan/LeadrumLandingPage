import { MapPin, Bot, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: MapPin,
      title: "Choisissez votre zone",
      description:
        "Sélectionnez une ville, un département ou une région. Ajoutez le secteur d'activité ciblé (restaurants, artisans, médecins...).",
    },
    {
      number: "02",
      icon: Bot,
      title: "Leadrum analyse tout",
      description:
        "Notre IA scrape Google Maps et audite chaque site : vitesse, mobile, design, SSL. Elle garde uniquement les sites qui ont besoin d'une refonte.",
    },
    {
      number: "03",
      icon: Phone,
      title: "Appelez avec le bon pitch",
      description:
        "Recevez la liste des prospects avec leur score, leurs problèmes et un script d'appel personnalisé. Plus qu'à décrocher.",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-background grid-pattern">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Comment ça marche</h2>
          <p className="text-lg text-muted-foreground">3 étapes pour remplir votre agenda</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 md:p-8 space-y-4 hover:border-primary/50 transition-all hover:-translate-y-1 h-full">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <step.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="text-sm font-mono text-muted-foreground">{step.number}</div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
          >
            Commencer maintenant →
          </Button>
        </div>
      </div>
    </section>
  )
}
