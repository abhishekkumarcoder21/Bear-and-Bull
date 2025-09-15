import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollToMembership = () => {
    const element = document.getElementById("membership");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    const element = document.getElementById("about");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black mb-6 text-glow">
          <br />
          <br />
          <span className="text-foreground">Transform Your</span>
          <br />
          <span className="text-primary">BODY</span>
        </h1>
        <h2 className="text-xl md:text-2xl font-semibold mb-8 text-foreground/90">
          Transform Your Life
        </h2>
        <p className="text-lg md:text-xl mb-12 text-foreground/80 max-w-2xl mx-auto leading-relaxed">
          Join PowerFit Gym and discover your strongest self. World-class equipment, 
          expert trainers, and a community that pushes you to achieve greatness.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            variant="hero" 
            size="xl"
            onClick={scrollToMembership}
            className="min-w-[200px]"
          >
            Join Now
          </Button>
          <Button 
            variant="neon" 
            size="xl"
            onClick={scrollToAbout}
            className="min-w-[200px]"
          >
            Learn More
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-border/30">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">100+</div>
            <div className="text-sm md:text-base text-foreground/70">Active Members</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">5+</div>
            <div className="text-sm md:text-base text-foreground/70">Expert Trainers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-sm md:text-base text-foreground/70">Access</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-primary" />
      </div>
    </section>
  );
};

export default HeroSection;