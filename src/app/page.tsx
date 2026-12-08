import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DiscoveryEngineSection } from "@/components/DiscoveryEngineSection";
import { MetricTreeSection } from "@/components/MetricTreeSection";
import { ResearchProblemSection } from "@/components/ResearchProblemSection";
import { EvidenceLogSection } from "@/components/EvidenceLogSection";
import { MvpPlannerSection } from "@/components/MvpPlannerSection";
import { MetricsRisksSection } from "@/components/MetricsRisksSection";
import { ScrollToTop } from "@/components/ScrollToTop";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50">
      <Navbar />
      <main>
        <HeroSection />
        <DiscoveryEngineSection />
        <MetricTreeSection />
        <ResearchProblemSection />
        <EvidenceLogSection />
        <MvpPlannerSection />
        <MetricsRisksSection />
      </main>
      <ScrollToTop />
    </div>
  );
}
