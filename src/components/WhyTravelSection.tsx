import { Button } from "./ui/button";
import { CalendarDays, Check } from "lucide-react";
import travelersGroup from "@/assets/travelers-group.png";

const benefits = [
  "Less Crowded Places",
  "Locally researched itineraries",
  "Premium experience without tourist traps",
  "Designed for Indian and global travelers",
  "Focus on comfort, safety, and authenticity",
];

const WhyTravelSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Side - Content */}
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Why Travel With Us
            </h2>
            <h3 className="text-lg text-muted-foreground mb-8">
              Why Travelers Choose HiddenBharat
            </h3>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            <Button variant="hero" size="lg" className="gap-2">
              <CalendarDays className="w-5 h-5" />
              Book Trip Now
            </Button>
          </div>

          {/* Right Side - Image */}
          <div className="relative animate-fade-in">
            <img
              src={travelersGroup}
              alt="Happy travelers"
              className="w-full max-w-md mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTravelSection;
