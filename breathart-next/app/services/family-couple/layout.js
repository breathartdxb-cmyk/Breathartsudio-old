import { BreadcrumbSchema, WebPageSchema, ServiceSchema } from '../../schema';

export const metadata = {
  title: 'Maternity, Cake Smash & Family Photography Dubai | BreathART',
  description: 'Maternity photoshoots, first-birthday cake smash and family photography in Dubai & Abu Dhabi — studio, outdoor or at home. Packages from AED 499.',
  alternates: {
    canonical: '/services/family-couple',
  },
  openGraph: {
    title: 'Maternity, Cake Smash & Family Photography Dubai | BreathART',
    description: 'Maternity photoshoots, first-birthday cake smash and family photography in Dubai & Abu Dhabi — studio, outdoor or at home. Packages from AED 499.',
    url: 'https://www.breathartstudio.com/services/family-couple',
    images: [
      {
        url: '/assets/gallery/family/maternity-couple-dance-twirl.webp',
        width: 1180,
        height: 2100,
        alt: 'Maternity couple photoshoot in Dubai by BreathART',
      },
    ],
  },
  twitter: {
    title: 'Maternity, Cake Smash & Family Photography Dubai | BreathART',
    description: 'Maternity photoshoots, first-birthday cake smash and family photography in Dubai & Abu Dhabi — studio, outdoor or at home. Packages from AED 499.',
    images: ['/assets/gallery/family/maternity-couple-dance-twirl.webp'],
  },
};

export default function FamilyCoupleLayout({ children }) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Family & Couple', url: '/services/family-couple' },
        ]}
      />
      <ServiceSchema
        services={[
          { name: 'Family Photography Dubai', description: 'Documenting your life\'s milestone moments and precious bonds with warm, cinematic fine-art storytelling.', url: '/services/family-couple' },
          { name: 'Couple Photography Dubai', description: 'Stunning outdoor romance portfolios and cinematic connection portraits.', url: '/services/family-couple' },
        ]}
      />
      <WebPageSchema
        name="Artistic Family & Couple Photography Dubai"
        description="Explore BreathArt's fine-art family and couple photography services in Dubai."
        url="/services/family-couple"
      />
      {children}
    </>
  );
}
