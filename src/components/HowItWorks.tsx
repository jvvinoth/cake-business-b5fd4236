import { useEffect, useRef, useState } from 'react';
import { Search, MessageCircle, Truck } from 'lucide-react';
import { howItWorks, howItWorksSection } from '../lib/siteContent';

const iconMap = {
  search: Search,
  'message-circle': MessageCircle,
  truck: Truck,
};

const HowItWorks = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-16 md:py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-3">
            {howItWorksSection.heading}
          </h2>
          <p className="font-body text-lg text-muted max-w-2xl mx-auto">
            {howItWorksSection.subtext}
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {howItWorks.map((step, index) => {
            const Icon = iconMap[step.icon as keyof typeof iconMap];
            return (
              <div
                key={step.id}
                className={`relative ${
                  isVisible ? 'animate-slideInLeft' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center font-display font-bold text-xl shadow-lg">
                  {step.id}
                </div>

                {/* Card */}
                <div className="bg-white border border-border rounded-3xl p-8 pt-12 transition-all hover:-translate-y-1 hover:shadow-card hover:border-secondary">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-semibold text-2xl text-text mb-3">
                    {step.title}
                  </h3>
                  <p className="font-body text-base text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
