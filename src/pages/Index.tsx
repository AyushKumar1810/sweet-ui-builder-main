import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PlacesSection from "@/components/PlacesSection";
import SolutionSection from "@/components/SolutionSection";
import PlanTripSection from "@/components/PlanTripSection";
import WhyTravelSection from "@/components/WhyTravelSection";
import ConnectSection from "@/components/ConnectSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <PlacesSection />
        <SolutionSection />
        <PlanTripSection />
        <WhyTravelSection />
        <ConnectSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
