import { useState } from "react";
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MapPin, Utensils, CreditCard, Shield, ChevronRight } from 'lucide-react';
import { YumifyLogo, YumifyIconOnly } from '@/components/YumifyLogo';

const Welcome = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Background - Premium Gradient */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-2xl" />
        </div>

        {/* Logo */}
        <div className="relative z-10 animate-fade-in">
          <div className="relative flex flex-col items-center gap-6">
            <div className="absolute inset-0 scale-150 bg-gradient-to-br from-primary/15 to-accent/10 rounded-full blur-3xl animate-pulse-soft" />
            <YumifyIconOnly size="xl" className="animate-float shadow-elevated" />
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="text-primary">Yum</span>
              <span className="text-accent">ify</span>
            </h1>
          </div>
        </div>

        {/* Tagline */}
        <p className="relative z-10 mt-8 text-lg md:text-xl lg:text-2xl text-muted-foreground text-center max-w-lg animate-fade-in-up font-medium leading-relaxed">
          Discover nearby messes, view weekly menus, and pay for your meals in advance.
        </p>

        {/* Features */}
        <div className="relative z-10 mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-2xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {[
            { icon: MapPin, label: 'Nearby Messes' },
            { icon: Utensils, label: 'Weekly Menus' },
            { icon: CreditCard, label: 'Easy Payments' },
            { icon: Shield, label: 'Secure & Fast' },
          ].map((feature) => (
            <div
              key={feature.label}
              className="flex flex-col items-center gap-3 p-4 rounded-xl bg-card shadow-premium hover-lift border border-border/50"
            >
              <div className="p-2.5 rounded-xl gradient-primary shadow-soft">
                <feature.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-sm font-medium text-center">{feature.label}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="relative z-10 mt-12 flex flex-col sm:flex-row gap-4 w-full max-w-sm animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Button 
            asChild 
            size="lg" 
            className="flex-1 gradient-primary text-primary-foreground shadow-elevated hover-scale group"
          >
            <Link to="/login" className="flex items-center justify-center gap-2">
              Login
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button 
            asChild 
            size="lg" 
            variant="outline" 
            className="flex-1 border-primary/30 hover:bg-primary/5 hover:border-primary/50 hover-scale"
          >
            <Link to="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-sm text-muted-foreground">
        <p>© 2026 Yumify. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Welcome;