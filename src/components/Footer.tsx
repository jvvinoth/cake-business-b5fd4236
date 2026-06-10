import { MapPin, Clock, Phone, Instagram, Facebook } from 'lucide-react';
import { siteInfo, footer } from '../lib/siteContent';

const Footer = () => {
  const handleWhatsAppClick = () => {
    window.open(siteInfo.whatsappLink, '_blank');
  };

  return (
    <footer className="bg-text text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-3xl mb-4">
              {siteInfo.businessName}
            </h3>
            <p className="font-body text-white/80 text-lg mb-6 max-w-md">
              {footer.tagline}
            </p>
            <button
              onClick={handleWhatsAppClick}
              className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-semibold transition-all hover:brightness-110"
            >
              <Phone className="w-5 h-5" />
              Order via WhatsApp
            </button>
          </div>

          {/* Delivery Areas */}
          <div>
            <h4 className="font-display font-semibold text-xl mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-secondary" />
              Delivery Areas
            </h4>
            <ul className="font-body text-white/80 space-y-2">
              {footer.deliveryAreas.map((area, index) => (
                <li key={index}>{area}</li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display font-semibold text-xl mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-secondary" />
              Hours
            </h4>
            <div className="font-body text-white/80 space-y-2">
              <p>
                <strong className="text-white">Mon - Fri:</strong><br />
                {footer.hours.weekday}
              </p>
              <p>
                <strong className="text-white">Sat - Sun:</strong><br />
                {footer.hours.weekend}
              </p>
            </div>
          </div>
        </div>

        {/* Notice */}
        <div className="border-t border-white/20 pt-8 mb-8">
          <p className="font-body text-white/70 text-sm text-center max-w-3xl mx-auto">
            <strong className="text-white">Please note:</strong> {footer.notice}
          </p>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/20 pt-8">
          <p className="font-body text-white/60 text-sm">
            © {new Date().getFullYear()} {siteInfo.businessName}. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={footer.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all hover:bg-accent hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={footer.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all hover:bg-accent hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
