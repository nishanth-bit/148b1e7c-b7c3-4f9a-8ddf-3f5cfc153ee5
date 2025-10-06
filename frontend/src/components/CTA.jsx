import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Mail } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export const CTA = () => {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <Card className="relative overflow-hidden bg-gradient-card border border-primary/30 shadow-elegant">
          {/* Background effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          </div>

          <CardContent className="relative p-12 sm:p-16">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                  Ready to Launch Your
                  <span className="text-gradient"> Next Mission?</span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Get in touch with our team to discuss how our cosmic radiators can enhance your spacecraft's thermal management system.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow text-base px-8 group">
                  Schedule Consultation
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10 text-foreground text-base px-8 group">
                  <Mail className="mr-2 w-5 h-5" />
                  Contact Sales
                </Button>
              </div>

              {/* Contact Info */}
              <div className="pt-8 grid sm:grid-cols-3 gap-6 text-sm">
                <div className="space-y-1">
                  <div className="font-semibold text-foreground">Email</div>
                  <div className="text-muted-foreground">sales@cosmicradiators.space</div>
                </div>
                <div className="space-y-1">
                  <div className="font-semibold text-foreground">Phone</div>
                  <div className="text-muted-foreground">+1 (555) 123-4567</div>
                </div>
                <div className="space-y-1">
                  <div className="font-semibold text-foreground">Response Time</div>
                  <div className="text-muted-foreground">Within 24 hours</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CTA;