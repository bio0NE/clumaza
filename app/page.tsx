import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about"
import { FlavorCarousel } from "@/components/flavor-carousel"
import { TokenomicsSection } from "@/components/bento-grid"
import { RoadmapSection } from "@/components/activations-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <FlavorCarousel />
      <TokenomicsSection />
      <RoadmapSection />
      <Footer />
    </main>
  )
}
