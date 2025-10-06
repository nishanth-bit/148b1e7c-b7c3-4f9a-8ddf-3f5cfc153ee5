import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, PlayCircle } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/30" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse mr-2" />
              <span className="text-sm font-medium text-primary">Next-Generation Thermal Management</span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="text-foreground">Revolutionizing</span>
              <br />
              <span className="text-gradient">Space Cooling</span>
              <br />
              <span className="text-foreground">Technology</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Advanced cosmic radiator systems engineered for extreme environments. 
              Delivering unparalleled thermal regulation for spacecraft, satellites, and deep space missions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow text-base px-8 group">
                Request Demo
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10 text-foreground text-base px-8 group">
                <PlayCircle className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Watch Video
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-1">
                <div className="font-display text-3xl sm:text-4xl font-bold text-primary">99.9%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Reliability</div>
              </div>
              <div className="space-y-1">
                <div className="font-display text-3xl sm:text-4xl font-bold text-primary">-273°C</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Min Operating</div>
              </div>
              <div className="space-y-1">
                <div className="font-display text-3xl sm:text-4xl font-bold text-primary">50+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Missions</div>
              </div>
            </div>
          </div>
          
          {/* Right Content - Hero Image */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            <div className="relative w-full max-w-2xl">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl animate-pulse-slow" />
              
              {/* Main image container */}
              <div className="relative rounded-3xl overflow-hidden shadow-elegant border border-primary/20 backdrop-blur-glass animate-float">
                <img
                  src="https://customer-assets-staging.emergentagent.com/job_148b1e7c-b7c3-4f9a-8ddf-3f5cfc153ee5/artifacts/uav1n3gu_generated_1759746689_1.png"
                  alt="Cosmic Radiator Technology"
                  className="w-full h-auto"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              
              {/* Floating info cards */}
              <div className="absolute -left-4 top-1/4 bg-gradient-card border border-primary/30 rounded-xl p-4 shadow-card backdrop-blur-glass max-w-[200px] hidden lg:block">
                <div className="text-sm font-medium text-foreground">Heat Dissipation</div>
                <div className="text-2xl font-display font-bold text-primary mt-1">5.2 kW</div>
                <div className="text-xs text-muted-foreground mt-1">Per panel</div>
              </div>
              
              <div className="absolute -right-4 bottom-1/4 bg-gradient-card border border-accent/30 rounded-xl p-4 shadow-card backdrop-blur-glass max-w-[200px] hidden lg:block">
                <div className="text-sm font-medium text-foreground">Surface Area</div>
                <div className="text-2xl font-display font-bold text-accent mt-1">12 m²</div>
                <div className="text-xs text-muted-foreground mt-1">Optimized design</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-muted-foreground">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;