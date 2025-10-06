import React from 'react';
import { Card, CardContent } from './ui/card';

export const Specifications = () => {
  const specs = [
    { category: 'Performance', items: [
      { label: 'Heat Rejection', value: '5.2 kW per panel' },
      { label: 'Thermal Efficiency', value: '98%' },
      { label: 'Operating Temperature', value: '-273°C to +400°C' },
      { label: 'Response Time', value: '<5 seconds' },
    ]},
    { category: 'Physical', items: [
      { label: 'Panel Area', value: '12 m² standard' },
      { label: 'Mass', value: '2.1 kg/m²' },
      { label: 'Thickness', value: '12 mm' },
      { label: 'Stowed Volume', value: '0.8 m³' },
    ]},
    { category: 'Materials', items: [
      { label: 'Structure', value: 'Carbon fiber composite' },
      { label: 'Coating', value: 'Nano-ceramic emissive' },
      { label: 'Heat Pipes', value: 'Variable conductance' },
      { label: 'Finish', value: 'High-emissivity' },
    ]},
    { category: 'Reliability', items: [
      { label: 'Design Life', value: '15+ years' },
      { label: 'MTBF', value: '>100,000 hours' },
      { label: 'Redundancy', value: 'Dual control systems' },
      { label: 'Certification', value: 'Space-grade qualified' },
    ]},
  ];

  return (
    <section id="specifications" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Technical
            <span className="text-gradient"> Specifications</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Detailed specifications for our flagship cosmic radiator system.
          </p>
        </div>

        {/* Specifications Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {specs.map((spec, index) => (
            <Card key={index} className="bg-gradient-card border border-border shadow-card hover:border-primary/30 transition-all">
              <CardContent className="p-8">
                <h3 className="font-display text-2xl font-bold text-foreground mb-6 pb-4 border-b border-border">
                  {spec.category}
                </h3>
                <div className="space-y-4">
                  {spec.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                      <span className="text-sm font-semibold text-foreground">{item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Download CTA */}
        <div className="mt-12 text-center">
          <Card className="inline-block bg-gradient-card border border-primary/30 shadow-elegant">
            <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="text-left">
                <h4 className="font-display text-lg font-semibold text-foreground mb-1">
                  Need detailed specifications?
                </h4>
                <p className="text-sm text-muted-foreground">
                  Download our complete technical documentation
                </p>
              </div>
              <button className="whitespace-nowrap px-6 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium text-sm transition-colors shadow-glow">
                Download PDF
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Specifications;