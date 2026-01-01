import { Search, BarChart3, MessageSquare } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Search,
      title: "Scraping intelligent",
      description:
        "On trouve les PME locales invisibles sur LinkedIn. Restaurants, artisans, médecins... Les prospects que vos concurrents ne contactent jamais.",
      link: "En savoir plus →",
    },
    {
      icon: BarChart3,
      title: "Audit IA automatique",
      description:
        "Chaque site est analysé : temps de chargement, responsive mobile, certificat SSL, qualité du design. Vous savez exactement quoi leur vendre.",
      link: "Voir un exemple →",
    },
    {
      icon: MessageSquare,
      title: "Pitch personnalisé",
      description:
        "Fini les scripts génériques. Pour chaque prospect, recevez une accroche basée sur les vrais problèmes de leur site. Taux de réponse x3.",
      link: "Tester gratuitement →",
    },
  ]

  return (
    <section id="features" className="py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Tout ce qu&apos;il vous faut pour closer</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-xl border border-border bg-card p-6 md:p-8 space-y-4 hover:border-primary/50 transition-all hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/30 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              <button className="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
                {feature.link}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
