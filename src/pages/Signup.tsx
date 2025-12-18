import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import signupIllustration from "@/assets/signup-illustration.png";

const Signup = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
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
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <a href="#" className="text-foreground/80 hover:text-primary font-medium transition-colors">Destinations</a>
              <a href="#" className="text-foreground/80 hover:text-primary font-medium transition-colors">Packages</a>
              <a href="#" className="text-foreground/80 hover:text-primary font-medium transition-colors">Stories</a>
              <a href="#" className="text-foreground/80 hover:text-primary font-medium transition-colors">Contact</a>
            </div>

            <Link to="/login">
              <Button variant="signin" className="gap-2">
                <ArrowRight className="w-4 h-4" />
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Side - Illustration */}
        <div className="hidden lg:flex items-center justify-center bg-secondary/30 p-8">
          <div className="relative w-full max-w-xl">
            <img
              src={signupIllustration}
              alt="Airport departure illustration"
              className="w-full animate-fade-in"
            />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex items-center justify-center px-4 lg:px-8 pt-24 lg:pt-0">
          <div className="w-full max-w-md animate-slide-up">
            <div className="bg-card/80 backdrop-blur-sm rounded-3xl p-8 lg:p-10 shadow-travel border border-border/50">
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground text-center mb-8">
                Create Your Account
              </h1>

              {/* Google Button */}
              <Button variant="google" className="mb-8">
                <svg viewBox="0 0 24 24" className="w-5 h-5 mr-3">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue With Google
              </Button>

              {/* Form */}
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Full name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="input-travel"
                  />
                </div>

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
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="input-travel"
                  />
                </div>

                <Button variant="hero" className="w-full gap-2 mt-2">
                  Sign Up
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>

              {/* Login Link */}
              <p className="text-center text-muted-foreground mt-6">
                Already Have An Account?{" "}
                <Link to="/login" className="text-primary font-medium hover:underline">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
