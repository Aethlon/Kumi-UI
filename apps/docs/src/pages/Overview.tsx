import { BentoArchitectureSection } from "./landing/BentoArchitectureSection"
import { CanvasSpotlightSection } from "./landing/CanvasSpotlightSection"
import { CatalogExplorerSection } from "./landing/CatalogExplorerSection"
import { FaqSection } from "./landing/FaqSection"
import { HeroSection } from "./landing/HeroSection"
import { LandingFooter } from "./landing/LandingFooter"
import { OpenSourceSection } from "./landing/OpenSourceSection"
import { ProofStripSection } from "./landing/ProofStripSection"
import { ProviderStripSection } from "./landing/ProviderStripSection"
import { QuickstartSection } from "./landing/QuickstartSection"

/*
 * Landing page composition rendered full-bleed at kumi.aethlon.xyz/.
 * Individual sections live cleanly under ./landing/*.
 */
export function Overview() {
  return (
    <div className="bg-background text-foreground">
      <HeroSection />
      <ProviderStripSection />
      <ProofStripSection />
      <CanvasSpotlightSection />
      <CatalogExplorerSection />
      <BentoArchitectureSection />
      <QuickstartSection />
      <FaqSection />
      <OpenSourceSection />
      <LandingFooter />
    </div>
  )
}
