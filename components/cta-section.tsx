"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function CTASection() {
  const linkedInUrl = "https://www.linkedin.com/in/theo-casadei-50b4a3272/"

  return (
    <section id="cta" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-secondary animate-gradient" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground">
            C&apos;est gratuit. Ça prend 2 minutes.
          </h2>

          <p className="text-lg md:text-xl text-primary-foreground/90">
            Rejoignez la beta Leadrum et recevez vos 10 premiers leads qualifiés sans rien payer.
          </p>

          <div className="max-w-md mx-auto">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-semibold text-lg px-8 py-6"
            >
              <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">
                Rejoindre la beta →
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-primary-foreground/90 pt-4">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>Gratuit pendant toute la beta</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>Pas de carte bancaire</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>Accès prioritaire aux nouvelles features</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>Support direct avec le fondateur</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
