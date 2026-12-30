import { BreadcrumbSchema, WebPageSchema, ServiceSchema } from '../../schema';

export const metadata = {
  title: 'Wedding Photographer Dubai | Pre-Wedding & Couple Shoots | BreathART',
  description: 'Wedding photographer in Dubai for nikah, Indian and Kerala weddings, mehndi and receptions, with photo and video from one team. Pre-wedding and couple shoots from AED 499.',
  alternates: {
    canonical: '/services/wedding',
  },
  openGraph: {
    title: 'Wedding Photographer Dubai | Pre-Wedding & Couple Shoots | BreathART',
    description: 'Wedding photographer in Dubai for nikah, Indian and Kerala weddings, mehndi and receptions, with photo and video from one team. Pre-wedding and couple shoots from AED 499.',
    url: 'https://www.breathartstudio.com/services/wedding',
    images: [
      {
        url: '/assets/gallery/wedding/breathart-pre-wedding-dubai-cover.webp',
        width: 1600,
        height: 1200,
        alt: 'Pre-wedding couple photoshoot in Dubai by BreathART',
      },
    ],
  },
  twitter: {
    title: 'Wedding Photographer Dubai | Pre-Wedding & Couple Shoots | BreathART',
    description: 'Wedding photographer in Dubai for nikah, Indian and Kerala weddings, mehndi and receptions, with photo and video from one team. Pre-wedding and couple shoots from AED 499.',
    images: ['/assets/gallery/wedding/breathart-pre-wedding-dubai-cover.webp'],
  },
};

export default function WeddingLayout({ children }) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Wedding & Romance', url: '/services/wedding' },
        ]}
      />
      <ServiceSchema
        services={[
          { name: 'Wedding Photography Dubai', description: 'Full-day comprehensive coverage of your luxury vows, candid emotion, and grand receptions.', url: '/services/wedding' },
          { name: 'Pre-Wedding Photoshoot Dubai', description: 'Pre-wedding, engagement and couple photoshoots at desert, Downtown, Old Dubai and beach locations, from AED 499.', url: '/services/wedding' },
          { name: 'Couple Photoshoot Dubai', description: 'Proposal, anniversary and honeymoon couple shoots in Dubai and the UAE.', url: '/services/wedding' },
        ]}
      />
      <WebPageSchema
        name="Wedding Photographer Dubai | Pre-Wedding & Couple Shoots"
        description="Explore BreathArt's fine-art wedding and pre-wedding photography in Dubai."
        url="/services/wedding"
      />
      {children}
    </>
  );
}
