import { PageTransition } from "@/components/PageTransition";
import { EditedHeroSection } from "@/components/sections/EditedHeroSection";
import { ReadHeroSection } from "@/components/sections/ReadHeroSection";

export default function Home() {
  return (
    <PageTransition>
      {/* Hero with Code Terminal */}
      <EditedHeroSection />
      
      {/* Hero with Centered Layout */}
      <ReadHeroSection />

      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      </div>
    </PageTransition>
  );
}
