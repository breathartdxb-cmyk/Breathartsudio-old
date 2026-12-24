import { BreadcrumbSchema, WebPageSchema, ServiceSchema } from '../../schema';

export const metadata = {
  title: 'Corporate Photography Dubai | Headshots & Team Photos | BreathART',
  description: 'Corporate photographer in Dubai for executive headshots, team photos, office and brand images. On-site mobile studio across Dubai, Sharjah & Abu Dhabi. Rated 4.9.',
  alternates: {
    canonical: '/services/corporate',
  },
  openGraph: {
    title: 'Corporate Photography Dubai | Headshots & Team Photos | BreathART',
    description: 'Corporate photographer in Dubai for executive headshots, team photos, office and brand images. On-site mobile studio across Dubai, Sharjah & Abu Dhabi. Rated 4.9.',
    url: 'https://www.breathartstudio.com/services/corporate',
    images: [
      {
        url: '/assets/corporate-events/dell-forum.webp',
        alt: 'Corporate event photography in Dubai by BreathART',
      },
    ],
  },
  twitter: {
    title: 'Corporate Photography Dubai | Headshots & Team Photos | BreathART',
    description: 'Corporate photographer in Dubai for executive headshots, team photos, office and brand images. On-site mobile studio across Dubai, Sharjah & Abu Dhabi. Rated 4.9.',
    images: ['/assets/corporate-events/dell-forum.webp'],
  },
};

export default function CorporateLayout({ children }) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Corporate & Events', url: '/services/corporate' },
        ]}
      />
      <ServiceSchema
        services={[
          { name: 'Corporate & Event Photography Dubai', description: 'Executive headshots, team photos and coverage of conferences, launches, award nights and company events.', url: '/services/corporate' },
        ]}
      />
      <WebPageSchema
        name="Corporate & Event Photography Dubai"
        description="Corporate headshots, team photos and corporate event photography and video in Dubai and Abu Dhabi."
        url="/services/corporate"
      />
      {children}
    </>
  );
}
