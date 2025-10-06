import React from 'react';
import { Card, CardContent } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { CheckCircle2 } from 'lucide-react';

export const Technology = () => {
  const technologies = [
    {
      id: 'coating',
      label: 'Advanced Coating',
      title: 'Nano-Engineered Surface Technology',
      description: 'Our proprietary coating system maximizes emissivity while minimizing solar absorptance, achieving industry-leading thermal performance.',
      features: [
        'High-emissivity nano-ceramic coating',
        'UV and atomic oxygen resistant',
        'Self-healing micro-structure',
        'Emissivity: 0.92 @ 300K',
      ],
      specs: [
        { label: 'Emissivity', value: '0.92' },
        { label: 'Solar Absorptance', value: '0.08' },
        { label: 'Durability', value: '15+ years' },
      ],
    },
    {
      id: 'structure',
      label: 'Panel Structure',
      title: 'Lightweight Composite Architecture',
      description: 'Carbon fiber composite construction with embedded heat pipes provides exceptional strength-to-weight ratio and thermal conductivity.',
      features: [
        'Carbon fiber reinforced polymer',
        'Integrated variable conductance heat pipes',
        'Optimized fin geometry',
        'Mass: 2.1 kg/m²',
      ],
      specs: [
        { label: 'Mass', value: '2.1 kg/m²' },
        { label: 'Thermal Conductivity', value: '400 W/m·K' },
        { label: 'Strength', value: '600 MPa' },
      ],
    },
    {
      id: 'control',
      label: 'Thermal Control',
      title: 'Adaptive Thermal Management',
      description: 'Intelligent control systems dynamically adjust heat rejection based on mission requirements and environmental conditions.',
      features: [
        'Real-time temperature monitoring',
        'Predictive thermal modeling',
        'Autonomous heat load balancing',
        'Response time: <5 seconds',
      ],
      specs: [
        { label: 'Response Time', value: '<5 sec' },
        { label: 'Temperature Accuracy', value: '±0.5°C' },
        { label: 'Control Range', value: '-273°C to +400°C' },
      ],
    },
  ];

  return (
    <section id="technology" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Cutting-Edge
            <span className="text-gradient"> Technology Stack</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore the innovative systems that make our cosmic radiators the most advanced in the industry.
          </p>
        </div>

        {/* Technology Tabs */}
        <Tabs defaultValue="coating" className="w-full">
          <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-3 mb-12 bg-card border border-border">
            {technologies.map((tech) => (
              <TabsTrigger
                key={tech.id}
                value={tech.id}
                className="text-sm sm:text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {tech.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {technologies.map((tech) => (
            <TabsContent key={tech.id} value={tech.id} className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                {/* Content */}
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
                      {tech.title}
                    </h3>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {tech.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {tech.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specs Card */}
                <Card className="bg-gradient-card border border-primary/30 shadow-card">
                  <CardContent className="p-8">
                    <h4 className="font-display text-xl font-semibold text-foreground mb-6">
                      Key Specifications
                    </h4>
                    <div className="space-y-6">
                      {tech.specs.map((spec, idx) => (
                        <div key={idx} className="space-y-2">
                          <div className="flex items-end justify-between">
                            <span className="text-sm text-muted-foreground">{spec.label}</span>
                            <span className="font-display text-2xl font-bold text-primary">
                              {spec.value}
                            </span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${85 + idx * 5}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Technology;