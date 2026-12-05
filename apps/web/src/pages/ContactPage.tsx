import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';

export const ContactPage: React.FC = () => (
  <div className="w-full min-h-screen py-16 px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto space-y-12">
      <PageHero
        compact
        eyebrow="Contact"
        title="Connect with VK TIME"
        description="Reach us for questions about our watches and watch care."
        image="/images/scenes/banner-contact.svg"
      />

      <div className="max-w-xl mx-auto bg-pure p-8 border border-platinum rounded-sm space-y-6 shadow-subtle">
        <h2 className="font-serif-luxury text-2xl text-charcoal">Contact Details</h2>
        <div className="space-y-4 text-xs text-graphite font-light">
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-gold flex-shrink-0" />
            <a href="mailto:concierge@vktime.com" className="hover:text-gold">concierge@vktime.com</a>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-gold flex-shrink-0" />
            <span><a href="tel:+919087615708" className="hover:text-gold">+91 90876 15708</a> (Mon–Fri 09:00–18:00 IST)</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default ContactPage;
