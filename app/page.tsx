import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { SocialProof } from "@/components/social-proof"
import { BeforeAfter } from "@/components/before-after"
import { HowItWorks } from "@/components/how-it-works"
import { Features } from "@/components/features"
import { Roadmap } from "@/components/roadmap"
import { VideoDemo } from "@/components/video-demo"
import { CTASection } from "@/components/cta-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <SocialProof />
      <BeforeAfter />
      <HowItWorks />
      <Features />
      <Roadmap />
      <VideoDemo />
      <CTASection />
      <FAQSection />
      <Footer />
    </div>
  )
}
