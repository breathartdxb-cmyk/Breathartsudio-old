import { BreadcrumbSchema, WebPageSchema, ServiceSchema } from '../../schema';

export const metadata = {
  title: 'Pre-Wedding & Wedding Photographer Dubai | Couple Shoots | BreathART',
  description: 'Pre-wedding and couple photoshoots in Dubai from AED 499: desert, Downtown and Old Dubai locations. Plus nikah, engagement and wedding photography and films.',
  alternates: {
    canonical: '/services/wedding',
  },
  openGraph: {
    title: 'Pre-Wedding & Wedding Photographer Dubai | Couple Shoots | BreathART',
    description: 'Pre-wedding and couple photoshoots in Dubai from AED 499: desert, Downtown and Old Dubai locations. Plus nikah, engagement and wedding photography and films.',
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
    title: 'Pre-Wedding & Wedding Photographer Dubai | Couple Shoots | BreathART',
    description: 'Pre-wedding and couple photoshoots in Dubai from AED 499: desert, Downtown and Old Dubai locations. Plus nikah, engagement and wedding photography and films.',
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
        name="Pre-Wedding & Wedding Photography Dubai"
        description="Explore BreathArt's fine-art wedding and pre-wedding photography in Dubai."
        url="/services/wedding"
      />
      {children}
    </>
  );
}
