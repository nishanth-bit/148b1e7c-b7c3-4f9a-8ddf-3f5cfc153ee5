import React from 'react';
import { Card, CardContent } from './ui/card';
import { Zap, Shield, Thermometer, Satellite } from 'lucide-react';

export const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'High Efficiency',
      description: 'Advanced heat rejection technology achieving 98% thermal transfer efficiency in vacuum environments.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/30',
    },
    {
      icon: Shield,
      title: 'Space-Grade Durability',
      description: 'Engineered to withstand micrometeorite impacts, radiation, and extreme temperature fluctuations.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/30',
    },
    {
      icon: Thermometer,
      title: 'Wide Temperature Range',
      description: 'Operational from -273°C to +400°C, with precise thermal regulation across all conditions.',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/30',
    },
    {
      icon: Satellite,
      title: 'Modular Design',
      description: 'Scalable architecture allows customization for any mission profile, from CubeSats to space stations.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/30',
    },
  ];

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Engineering Excellence in
            <span className="text-gradient"> Every Detail</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our cosmic radiators set the industry standard for performance, reliability, and innovation.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className={`bg-gradient-card border ${feature.borderColor} shadow-card hover:shadow-elegant transition-all duration-300 group cursor-pointer`}
              >
                <CardContent className="p-6 flex flex-col h-full">
                  <div className={`${feature.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;