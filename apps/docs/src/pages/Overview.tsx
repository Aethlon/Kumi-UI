import { BentoArchitectureSection } from "./landing/BentoArchitectureSection"
import { CanvasSpotlightSection } from "./landing/CanvasSpotlightSection"
import { HeroSection } from "./landing/HeroSection"
import { LandingFooter } from "./landing/LandingFooter"
import { OpenSourceSection } from "./landing/OpenSourceSection"
import { QuickstartSection } from "./landing/QuickstartSection"

/*
 * Landing page composition rendered full-bleed at kumi.aethlon.xyz/.
 * Individual sections live cleanly under ./landing/*.
 */
export function Overview() {
  return (
    <div className="bg-background text-foreground">
      <HeroSection />
      <CanvasSpotlightSection />
      <BentoArchitectureSection />
      <QuickstartSection />
      <OpenSourceSection />
      <LandingFooter />
    </div>
  )
}
