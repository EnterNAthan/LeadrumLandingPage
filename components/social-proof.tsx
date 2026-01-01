export function SocialProof() {
  return (
    <section className="py-12 bg-card/30 border-y border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-6">Propulsé par</p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60 hover:opacity-100 transition-opacity">
          <div className="text-lg font-semibold">Google Maps API</div>
          <div className="text-lg font-semibold">OpenAI</div>
          <div className="text-lg font-semibold">Vercel</div>
          <div className="text-lg font-semibold">Made in France 🇫🇷</div>
        </div>
      </div>
    </section>
  )
}
