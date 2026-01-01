import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function HeroSection() {
  const linkedInUrl = "https://www.linkedin.com/in/theo-casadei-50b4a3272/"

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Updated gradient with exact LinkedIn banner colors: royal blue #0025CE, cyan #00EAFF, blue-violet #5764DB */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0025CE]/20 via-background to-[#5764DB]/30" />
      <div className="absolute inset-0 dots-pattern opacity-20" />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight">
            Ne prospectez que des clients qui ont <span className="text-accent">BESOIN de vous</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Leadrum scrape Google Maps, analyse chaque site web avec l&apos;IA et vous livre uniquement les entreprises
            avec un site à refaire + le pitch parfait.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground font-bold hover:bg-accent/90 hover:shadow-2xl hover:shadow-accent/50 hover:scale-105 transition-all text-lg px-8 py-6"
            >
              <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">
                Rejoindre la beta gratuite →
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground pt-2">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" />
              <span>Gratuit pendant la beta</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" />
              <span>Sans carte bancaire</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" />
              <span>10 leads offerts</span>
            </div>
          </div>

          {/* Mockup placeholder */}
          <div className="pt-12">
            <div className="relative mx-auto max-w-5xl">
              {/* Updated mockup border and shadow with yellow accent */}
              <div className="rounded-xl border-2 border-accent/30 bg-card/50 backdrop-blur-sm p-6 shadow-2xl shadow-accent/20">
                <div className="aspect-video rounded-lg bg-gradient-to-br from-[#0025CE]/20 via-card to-[#5764DB]/20 flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="text-4xl">📊</div>
                    <p className="text-muted-foreground">Dashboard Preview</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sectors banner */}
          <div className="pt-8">
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              <span className="text-muted-foreground">Tous secteurs :</span>
              {/* Updated sector badges with royal blue and cyan colors */}
              <span className="px-3 py-1 rounded-full bg-[#0025CE]/10 border border-[#0025CE]/30 backdrop-blur-sm">
                🔨 Artisans
              </span>
              <span className="px-3 py-1 rounded-full bg-[#00EAFF]/10 border border-[#00EAFF]/30 backdrop-blur-sm">
                🍕 Restaurants
              </span>
              <span className="px-3 py-1 rounded-full bg-[#5764DB]/10 border border-[#5764DB]/30 backdrop-blur-sm">
                🏥 Médecins
              </span>
              <span className="px-3 py-1 rounded-full bg-[#667ED2]/10 border border-[#667ED2]/30 backdrop-blur-sm">
                🏠 Immobilier
              </span>
              <span className="px-3 py-1 rounded-full bg-accent/20 border border-accent/50 backdrop-blur-sm font-semibold text-accent-foreground">
                + tous secteurs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
