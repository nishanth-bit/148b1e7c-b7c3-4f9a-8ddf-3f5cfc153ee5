import React from 'react';
import { Card, CardContent } from './ui/card';
import { Rocket, SatelliteDish, Moon, Network } from 'lucide-react';

export const Applications = () => {
  const applications = [
    {
      icon: Rocket,
      title: 'Launch Vehicles',
      description: 'Critical thermal management for rocket stages, ensuring optimal performance during ascent and deployment.',
      stats: '12+ Launch Systems',
      gradient: 'from-primary/20 to-transparent',
    },
    {
      icon: SatelliteDish,
      title: 'Satellites',
      description: 'Precision cooling for communication, Earth observation, and scientific satellites in LEO and GEO orbits.',
      stats: '200+ Satellites',
      gradient: 'from-accent/20 to-transparent',
    },
    {
      icon: Moon,
      title: 'Deep Space Missions',
      description: 'Reliable thermal control for interplanetary probes and long-duration exploration missions.',
      stats: '8 Deep Space Probes',
      gradient: 'from-primary/20 to-transparent',
    },
    {
      icon: Network,
      title: 'Space Stations',
      description: 'Large-scale heat rejection systems for crewed habitats and orbital research facilities.',
      stats: '3 Station Modules',
      gradient: 'from-accent/20 to-transparent',
    },
  ];

  return (
    <section id="applications" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Powering Missions
            <span className="text-gradient"> Across the Solar System</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From Earth orbit to deep space, our radiators deliver uncompromising performance.
          </p>
        </div>

        {/* Applications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {applications.map((app, index) => {
            const Icon = app.icon;
            return (
              <Card
                key={index}
                className="bg-gradient-card border border-border shadow-card hover:shadow-elegant hover:border-primary/30 transition-all duration-300 group overflow-hidden relative"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
                
                <CardContent className="relative p-6 flex flex-col h-full">
                  <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {app.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
                    {app.description}
                  </p>
                  
                  <div className="pt-4 border-t border-border mt-auto">
                    <span className="text-xs font-medium text-primary">{app.stats}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Mission Success Banner */}
        <div className="mt-16 bg-gradient-card border border-primary/30 rounded-2xl p-8 shadow-card">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="font-display text-4xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Successful Missions</div>
            </div>
            <div className="space-y-2">
              <div className="font-display text-4xl font-bold text-primary">15</div>
              <div className="text-sm text-muted-foreground">Years in Orbit</div>
            </div>
            <div className="space-y-2">
              <div className="font-display text-4xl font-bold text-primary">99.9%</div>
              <div className="text-sm text-muted-foreground">Mission Reliability</div>
            </div>
            <div className="space-y-2">
              <div className="font-display text-4xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Mission Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Applications;