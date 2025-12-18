import { CheckCircle, MapPinned, Compass, FileText, Award } from "lucide-react";
import solutionFlow from "@/assets/solution-flow.png";

const features = [
  { icon: CheckCircle, text: "Complete Travel Support" },
  { icon: FileText, text: "Personalized Travel Itineraries" },
  { icon: Compass, text: "Destination Discovery" },
  { icon: Award, text: "Premium Yet Practical" },
];

const SolutionSection = () => {
  return (
    <section id="packages" className="py-16 lg:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Side - Flow Image */}
          <div className="relative animate-fade-in order-2 lg:order-1">
            <img
              src={solutionFlow}
              alt="Travel planning flow"
              className="w-full max-w-lg mx-auto"
            />
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-8">
              One Stop Solution{" "}
              <span className="text-gradient">For Your Trips</span>
            </h2>

            <div className="space-y-5">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
