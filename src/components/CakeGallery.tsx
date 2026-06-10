import { useState, useEffect, useRef } from 'react';
import { cakeGallery, categories, cakes, siteInfo } from '../lib/siteContent';

const CakeGallery = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const filteredCakes = activeCategory === 'all'
    ? cakes
    : cakes.filter((cake) => cake.category === activeCategory);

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

  const handleOrderClick = (cakeName: string) => {
    const message = encodeURIComponent(`Hi! I'd like to order the ${cakeName}. Can you please share more details?`);
    window.open(`${siteInfo.whatsappLink}?text=${message}`, '_blank');
  };

  return (
    <section
      id="cakes"
      ref={sectionRef}
      className="py-16 md:py-24 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-3">
            {cakeGallery.heading}
          </h2>
          <p className="font-body text-lg text-muted max-w-2xl mx-auto">
            {cakeGallery.subtext}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-accent text-white border border-accent'
                  : 'bg-transparent text-muted border border-border hover:bg-surface'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCakes.map((cake, index) => (
            <div
              key={cake.id}
              className={`bg-white border border-border rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card hover:border-secondary group ${
                isVisible ? 'animate-fadeUp' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Image */}
              <div className="aspect-[4/3] bg-surface overflow-hidden">
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display font-semibold text-2xl text-text mb-2">
                  {cake.name}
                </h3>
                <p className="font-body text-sm text-muted leading-relaxed mb-4 line-clamp-2">
                  {cake.description}
                </p>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <span className="font-body font-bold text-xl text-primary">
                    {cake.price}
                  </span>
                  <button
                    onClick={() => handleOrderClick(cake.name)}
                    className="inline-flex items-center gap-1 bg-accent text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:brightness-110"
                  >
                    Order via WhatsApp →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CakeGallery;
