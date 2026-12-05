import React from 'react';
import { Link } from 'react-router-dom';
import { VkLogo } from '../common/VkLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-pure text-charcoal border-t border-platinum pt-16 pb-12 mt-auto">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#03F008] via-[#02D2C1] to-[#0241FC] opacity-80" />
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand identity column */}
        <div className="md:col-span-4 space-y-4">
          <VkLogo size="md" />
          <p className="text-xs text-graphite leading-relaxed max-w-sm pt-2">
            VK TIME creates wristwatches that transcend fleeting trends. Grounded in architectural minimalism, pure materials, and horological integrity.
          </p>
          <div className="pt-2 text-[11px] uppercase tracking-luxury text-silver">
            Geneva &bull; Zurich &bull; Mumbai
          </div>
        </div>

        {/* Collections */}
        <div className="md:col-span-2 space-y-3">
          <p className="text-[10px] uppercase tracking-ultra text-silver font-medium">Collections</p>
          <ul className="space-y-2 text-xs text-graphite font-light">
            <li><Link to="/collections/the-classic-collection" className="hover:text-gold transition-colors">The Classic</Link></li>
            <li><Link to="/collections/the-automatic-collection" className="hover:text-gold transition-colors">The Automatic</Link></li>
            <li><Link to="/collections/the-minimal-collection" className="hover:text-gold transition-colors">The Minimal</Link></li>
            <li><Link to="/collections/the-chronograph-collection" className="hover:text-gold transition-colors">The Chronograph</Link></li>
            <li><Link to="/collections/the-signature-collection" className="hover:text-gold transition-colors">The Signature</Link></li>
            <li><Link to="/limited-edition" className="hover:text-gold transition-colors font-medium text-charcoal">Limited Editions</Link></li>
          </ul>
        </div>

        {/* Horological Guidance */}
        <div className="md:col-span-2 space-y-3">
          <p className="text-[10px] uppercase tracking-ultra text-silver font-medium">Horology & Guide</p>
          <ul className="space-y-2 text-xs text-graphite font-light">
            <li><Link to="/craftsmanship" className="hover:text-gold transition-colors">Movement Craft</Link></li>
            <li><Link to="/size-guide" className="hover:text-gold transition-colors">Wrist Sizing Guide</Link></li>
            <li><Link to="/watch-care" className="hover:text-gold transition-colors">Watch Care</Link></li>
            <li><Link to="/watch-finder" className="hover:text-gold transition-colors">Watch Finder Tool</Link></li>
            <li><Link to="/compare" className="hover:text-gold transition-colors">Compare Timepieces</Link></li>
            <li><Link to="/journal" className="hover:text-gold transition-colors">The Gazette</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-4 space-y-4">
          <p className="text-[10px] uppercase tracking-ultra text-silver font-medium">Contact</p>

          <div className="pt-2 text-xs space-y-1 text-graphite font-light">
            <p><Link to="/contact" className="hover:text-gold">Email: concierge@vktime.com</Link></p>
            <p><a href="tel:+919087615708" className="hover:text-gold">Phone: +91 90876 15708</a></p>
          </div>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-platinum flex flex-col sm:flex-row items-center justify-between text-[11px] text-silver space-y-3 sm:space-y-0">
        <div>&copy; {new Date().getFullYear()} VK TIME. All rights reserved.</div>
        <div className="flex space-x-6">
          <Link to="/privacy-policy" className="hover:text-charcoal transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-charcoal transition-colors">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
