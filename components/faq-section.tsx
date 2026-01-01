import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "C'est légal de scraper Google Maps ?",
      answer:
        "Oui. Nous collectons uniquement des données publiquement accessibles (nom, adresse, téléphone, site web). Nous respectons le robots.txt et les conditions d'utilisation des plateformes.",
    },
    {
      question: "Ça marche pour mon secteur d'activité ?",
      answer:
        "Oui, pour tous les secteurs locaux : artisans (plombiers, électriciens, couvreurs...), restaurants, commerces, professions médicales, immobilier, auto-écoles, etc. Si c'est sur Google Maps, Leadrum peut le trouver.",
    },
    {
      question: "Quelle est la différence avec les autres outils de scraping ?",
      answer:
        "Les outils classiques vous donnent une liste brute. Leadrum QUALIFIE chaque prospect avec une IA qui analyse leur site web et génère un pitch personnalisé. Vous ne perdez plus de temps avec des prospects qui n'ont pas besoin de vous.",
    },
    {
      question: "Combien ça coûtera après la beta ?",
      answer:
        "On ne sait pas encore ! On construit le pricing avec nos premiers utilisateurs. Rejoignez la beta pour influencer le prix et bénéficier d'un tarif early-adopter à vie.",
    },
    {
      question: "Je peux exporter les données ?",
      answer:
        "Oui, export CSV illimité. Vos données vous appartiennent, vous pouvez les utiliser dans votre CRM ou outil préféré.",
    },
    {
      question: "C'est vraiment gratuit ?",
      answer:
        "Oui, pendant toute la durée de la beta. Pas de piège, pas de carte bancaire. On veut vos retours pour améliorer Leadrum.",
    },
  ]

  return (
    <section id="faq" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Questions fréquentes</h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border border-border bg-card px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-semibold text-base">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
