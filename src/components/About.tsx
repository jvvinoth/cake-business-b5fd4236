import { useEffect, useRef, useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { about } from '../lib/siteContent';

const About = () => {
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
      id="about"
      ref={sectionRef}
      className="py-16 md:py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div
            className={`relative rounded-3xl overflow-hidden shadow-card ${
              isVisible ? 'animate-fadeUp' : 'opacity-0'
            }`}
          >
            <img
              src={about.image}
              alt="Our baking process"
              className="w-full h-full object-cover aspect-[4/3]"
            />
          </div>

          {/* Content */}
          <div
            className={`${isVisible ? 'animate-fadeUp' : 'opacity-0'}`}
            style={{ animationDelay: '0.2s' }}
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-6">
              {about.heading}
            </h2>

            <div className="font-body text-lg text-text leading-relaxed mb-8 whitespace-pre-line">
              {about.story}
            </div>

            {/* Promises */}
            <div className="space-y-4">
              {about.promises.map((promise, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 bg-white rounded-2xl border border-border transition-all hover:border-secondary hover:shadow-sm"
                >
                  <div className="flex-shrink-0 w-6 h-6 mt-0.5">
                    <CheckCircle className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <h3 className="font-body font-semibold text-text mb-1">
                      {promise.title}
                    </h3>
                    <p className="font-body text-sm text-muted leading-relaxed">
                      {promise.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
