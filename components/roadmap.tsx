import { Check, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Roadmap() {
  const linkedInUrl = "https://www.linkedin.com/in/theo-casadei-50b4a3272/"

  const items = [
    {
      status: "available",
      title: "Scraping Google Maps",
      description: "Trouvez des milliers de prospects par zone et secteur",
    },
    {
      status: "available",
      title: "Audit IA des sites",
      description: "Score automatique de qualité et liste des problèmes",
    },
    {
      status: "available",
      title: "Pitch personnalisé",
      description: "Script d'appel adapté à chaque prospect",
    },
    {
      status: "soon",
      title: "Intégration CRM",
      description: "Sync automatique avec Pipedrive, HubSpot, GoHighLevel",
    },
    {
      status: "soon",
      title: "Cold email automation",
      description: "Envoi automatique de séquences personnalisées",
    },
    {
      status: "soon",
      title: "Multi-services",
      description: "Qualifiez aussi pour SEO, photos pro, réseaux sociaux",
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Un produit qui évolue pour vous</h2>
          <p className="text-lg text-muted-foreground">Déjà disponible et bientôt encore mieux</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-border bg-card p-6 space-y-3 hover:border-primary/50 transition-all"
            >
              <div>
                {item.status === "available" ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/20 text-success text-xs font-medium border border-success/50">
                    <Check className="h-3 w-3" />
                    DISPONIBLE
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warning/20 text-warning text-xs font-medium border border-warning/50">
                    <Clock className="h-3 w-3" />
                    BIENTÔT
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
          >
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">
              Rejoindre la beta pour avoir accès en premier →
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
