import { X, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"

export function BeforeAfter() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-background to-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Avant vs <span className="text-accent">Après Leadrum</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border-2 border-accent/30 shadow-2xl shadow-accent/20">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0025CE]/5 via-card to-[#00EAFF]/5" />
            <div className="relative grid md:grid-cols-2 divide-x divide-border/50">
              {/* Before Section */}
              <div className="p-8 md:p-10 lg:p-12 bg-gradient-to-br from-destructive/20 to-transparent backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <X className="h-6 w-6 text-destructive" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-destructive">Avant</h3>
                </div>

                <div className="space-y-6">
                  {[
                    { title: "2-3h par jour", desc: "à scroller Google Maps" },
                    { title: "Qualification manuelle", desc: "de chaque site" },
                    { title: "Cold calls génériques", desc: "→ 2% de réponse" },
                    { title: "Aucune idée", desc: "des problèmes du prospect" },
                    { title: "Prospects", desc: "qui n'ont pas besoin de vous" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 group">
                      <X className="h-5 w-5 text-destructive mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-semibold text-foreground">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* After Section */}
              <div className="p-8 md:p-10 lg:p-12 bg-gradient-to-br from-accent/10 to-transparent backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                    <ShieldAlert className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-accent">Après</h3>
                </div>

                <div className="space-y-6">
                  {[
                    { title: "20-50 leads qualifiés", desc: "chaque matin" },
                    { title: 'Score de "besoin de refonte"', desc: "par l'IA" },
                    { title: "Pitch personnalisé", desc: "pour chaque prospect" },
                    { title: "Liste précise", desc: "des problèmes de leur site" },
                    { title: "Taux de conversion x3", desc: "sur vos appels" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 group">
                      <ShieldAlert className="h-5 w-5 text-accent mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-semibold text-foreground">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Gradient overlay separator */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/50 to-transparent hidden md:block" />
          </div>
        </div>

        <div className="text-center mt-10">
          <Button
            size="lg"
            asChild
            className="bg-accent text-accent-foreground font-bold hover:bg-accent/90 hover:shadow-2xl hover:shadow-accent/50 hover:scale-105 transition-all"
          >
            <a href="https://www.linkedin.com/in/theo-casadei-50b4a3272/" target="_blank" rel="noopener noreferrer">
              Essayer Leadrum gratuitement →
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
