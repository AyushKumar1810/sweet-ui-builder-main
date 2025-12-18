import { Button } from "./ui/button";
import { CalendarDays } from "lucide-react";
import tripIllustration from "@/assets/trip-illustration.png";

const PlanTripSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Side - Image */}
          <div className="relative animate-float">
            <img
              src={tripIllustration}
              alt="Plan your trip illustration"
              className="w-full max-w-md mx-auto"
            />
          </div>

          {/* Right Side - Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Plan Your Trip Now
            </h2>
            
            <Button variant="hero" size="lg" className="gap-2">
              Enquire Now
              <CalendarDays className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanTripSection;
