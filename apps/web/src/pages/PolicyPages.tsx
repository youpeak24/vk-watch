import React from 'react';

export const PolicyPage: React.FC<{ title: string; subtitle: string; content: string[] }> = ({ title, subtitle, content }) => {
  return (
    <div className="w-full min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-pure p-8 sm:p-12 border border-platinum rounded-sm space-y-6">
        <span className="text-[10px] uppercase tracking-ultra text-gold font-medium">{subtitle}</span>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl text-charcoal">{title}</h1>
        <div className="space-y-4 text-xs sm:text-sm text-graphite font-light leading-relaxed border-t border-platinum pt-6">
          {content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PrivacyPolicyPage = () => (
  <PolicyPage
    title="Privacy Policy"
    subtitle="Your Information"
    content={[
      'This is an informational website. It has no accounts, forms or payments, and it does not ask visitors for personal information.',
      'Your browser stores the list of watches you choose to compare and remembers that the opening animation has played. This data stays on your device and you can clear it in your browser settings.',
      'If you email or call us, the details you share are used only to respond to you. The hosting provider and font service may record standard technical data such as IP address and browser type.',
    ]}
  />
);

export const TermsPage = () => (
  <PolicyPage
    title="Terms of Use"
    subtitle="Using This Website"
    content={[
      'This website presents general information about VK TIME watches and watchmaking. Nothing on it is an offer for sale.',
      'Specifications, images and availability of models may change without notice and should be confirmed with VK TIME.',
      'Unauthorized reproduction of the VK monogram, trademarks, artwork or text is not permitted.',
    ]}
  />
);
