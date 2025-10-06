import React from 'react';
import { Card, CardContent } from './ui/card';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Chief Engineer, Orbital Dynamics',
      company: 'Leading Satellite Manufacturer',
      content: 'The thermal performance of these radiators exceeded our expectations. We\'ve deployed them on 15 satellites with zero failures.',
      rating: 5,
      avatar: 'SC',
    },
    {
      name: 'Michael Rodriguez',
      role: 'Mission Director',
      company: 'Deep Space Exploration Agency',
      content: 'Critical for our Mars mission success. The adaptive thermal control saved our instruments during unexpected solar activity.',
      rating: 5,
      avatar: 'MR',
    },
    {
      name: 'Dr. James Thompson',
      role: 'Thermal Systems Lead',
      company: 'International Space Station Program',
      content: 'Outstanding reliability and performance. These radiators have been operational for over 8 years without degradation.',
      rating: 5,
      avatar: 'JT',
    },
  ];

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Trusted by
            <span className="text-gradient"> Industry Leaders</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            See what our partners say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-gradient-card border border-border shadow-card hover:shadow-elegant hover:border-primary/30 transition-all group">
              <CardContent className="p-8 flex flex-col h-full">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-10 h-10 text-primary/30 group-hover:text-primary/50 transition-colors" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-border mt-auto">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="font-display font-semibold text-primary">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partner Logos */}
        <div className="mt-20">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by leading organizations worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            {['NASA', 'ESA', 'SpaceX', 'Blue Origin', 'Boeing'].map((partner) => (
              <div key={partner} className="font-display text-2xl font-bold text-muted-foreground hover:text-foreground transition-colors">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;