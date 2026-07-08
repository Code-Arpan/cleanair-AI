import { HeroSection } from "./components/HeroSection";
import { EnvironmentalCards } from "./components/EnvironmentalCards";
import { HowItWorksTimeline } from "./components/HowItWorksTimeline";
import { FeaturesGrid } from "./components/FeaturesGrid";
import { DemoVideoComponent } from "./components/DemoVideoComponent";
import { HealthAdvisoryWidget } from "./components/HealthAdvisoryWidget";
import { StatisticsSection } from "./components/StatisticsSection";
import { TechnologyGrid } from "./components/TechnologyGrid";
import { FAQComponent } from "./components/FAQComponent";

export function LandingPage() {
  return (
    <div className="w-full flex flex-col">
      <HeroSection />
      <EnvironmentalCards />
      <HowItWorksTimeline />
      <FeaturesGrid />
      <DemoVideoComponent />
      <HealthAdvisoryWidget />
      <StatisticsSection />
      <TechnologyGrid />
      <FAQComponent />
    </div>
  );
}
