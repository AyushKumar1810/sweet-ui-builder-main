import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const footerLinks = {
  main: ["Home", "About", "Packages", "Contact Us", "Destinations"],
  destinations: ["Kerala", "Meghalaya", "Uttarakhand", "Uttar Pradesh", "Himachal Pradesh"],
  social: ["Facebook", "Instagram", "Reddit", "Youtube", "Newsletters"],
};

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-10">
          {/* Logo & Tagline */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 50 35" className="w-12 h-8" fill="none">
                <path 
                  d="M3 3 L3 32 M3 17.5 L15 17.5 M15 3 L15 32" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth="4" 
                  strokeLinecap="round"
                />
                <path 
                  d="M23 3 L23 32 M23 3 L33 3 Q42 3 42 11 Q42 17.5 33 17.5 L23 17.5 M23 17.5 L35 17.5 Q47 17.5 47 24.5 Q47 32 35 32 L23 32" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth="4" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-xl font-bold text-foreground">Hidden Bharat</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Connecting travelers with authentic, immersive
              journeys while empowering local communities.
            </p>
          </div>

          {/* Main Links */}
          <div>
            <ul className="space-y-2">
              {footerLinks.main.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <ul className="space-y-2">
              {footerLinks.destinations.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <ul className="space-y-2 mb-6">
              {footerLinks.social.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            <div>
              <p className="text-sm font-medium text-foreground mb-2">
                Subscribe to Newsletter
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="input-travel flex-1 py-2 text-sm"
                />
                <Button variant="default" size="sm">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            Copyright© 2025 | All rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
