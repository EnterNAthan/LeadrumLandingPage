import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export function VideoDemo() {
  return (
    <section className="py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Une démo vaut mille mots</h2>
          <p className="text-lg text-muted-foreground">Regardez comment trouver 20 clients qualifiés en 2 minutes</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-xl overflow-hidden border border-primary/50 shadow-2xl shadow-primary/20 group cursor-pointer">
            <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="h-8 w-8 text-primary-foreground ml-1" fill="currentColor" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-10">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
          >
            Essayer Leadrum maintenant →
          </Button>
        </div>
      </div>
    </section>
  )
}
