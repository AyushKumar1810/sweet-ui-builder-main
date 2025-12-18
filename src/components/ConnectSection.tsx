import { Button } from "./ui/button";
import { CheckCircle } from "lucide-react";

const benefits = [
  "Personalized travel guidance, not generic packages",
  "Curated itineraries based on your interests and pace",
  "Honest destination advice from local research",
  "No spam. No pressure. Just meaningful travel help",
  "End-to-end planning support across India",
];

const ConnectSection = () => {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left Side - Benefits */}
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-8">
              Want to Connect
            </h2>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-travel animate-fade-in">
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="input-travel"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="input-travel"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Destiny Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your dream destination..."
                  className="input-travel resize-none"
                />
              </div>

              <Button variant="hero" className="w-full sm:w-auto">
                Connect
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConnectSection;
