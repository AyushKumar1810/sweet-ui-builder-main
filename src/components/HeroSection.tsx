import { Button } from "./ui/button";
import { Search, ChevronDown, MapPin, Sun, Building } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 gradient-hero overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-4 lg:mb-6 animate-slide-up">
            Uncover India's{" "}
            <span className="text-gradient">Hidden Gems</span>
          </h1>
          <p className="text-muted-foreground text-base lg:text-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
            A premium marketplace connecting travelers with authentic, off-the-beaten-path
            destinations while empowering local communities through sustainable tourism.
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 w-full sm:w-auto">
            <Building className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground font-medium">Hawa Mahal</span>
            <ChevronDown className="w-4 h-4 text-muted-foreground ml-auto" />
          </div>
          
          <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 w-full sm:w-auto">
            <Sun className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground font-medium">Summer</span>
            <ChevronDown className="w-4 h-4 text-muted-foreground ml-auto" />
          </div>
          
          <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 w-full sm:w-auto">
            <MapPin className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground font-medium">Rajasthan</span>
            <ChevronDown className="w-4 h-4 text-muted-foreground ml-auto" />
          </div>
          
          <Button variant="search" size="lg">
            <Search className="w-5 h-5" />
            Search
          </Button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default HeroSection;
