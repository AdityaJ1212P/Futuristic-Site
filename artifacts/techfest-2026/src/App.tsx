import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CompetitionsSection } from "@/components/sections/CompetitionsSection";
import { ExhibitionsSection } from "@/components/sections/ExhibitionsSection";
import { SpeakersSection } from "@/components/sections/SpeakersSection";
import { WorkshopsSection } from "@/components/sections/WorkshopsSection";
import { SpaceZoneSection } from "@/components/sections/SpaceZoneSection";
import { AiCitySection } from "@/components/sections/AiCitySection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { SponsorsSection } from "@/components/sections/SponsorsSection";
import { RegisterSection } from "@/components/sections/RegisterSection";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="dark min-h-screen w-full bg-background text-foreground overflow-x-hidden selection:bg-cyan-500/30">
          <Nav />
          <HeroSection />
          <AboutSection />
          <CompetitionsSection />
          <ExhibitionsSection />
          <SpeakersSection />
          <WorkshopsSection />
          <SpaceZoneSection />
          <AiCitySection />
          <TimelineSection />
          <SponsorsSection />
          <RegisterSection />
          <Footer />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
