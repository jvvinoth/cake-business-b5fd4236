import { hero } from '../lib/siteContent';

const HeroSection = () => {
  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector(hero.ctaLink);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={hero.backgroundImage}
          alt="Handcrafted cake"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-text/70 to-text/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-2xl">
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white leading-[1.1] tracking-tight mb-6 animate-fadeUp">
            {hero.headline}
          </h1>
          
          <p
            className="font-body text-lg md:text-xl text-white/90 leading-relaxed max-w-xl mb-8 animate-fadeUp"
            style={{ animationDelay: '0.2s' }}
          >
            {hero.subtext}
          </p>

          <a
            href={hero.ctaLink}
            onClick={handleCTAClick}
            className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:brightness-110 hover:-translate-y-1 shadow-2xl animate-fadeUp"
            style={{ animationDelay: '0.4s' }}
          >
            {hero.ctaText}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
