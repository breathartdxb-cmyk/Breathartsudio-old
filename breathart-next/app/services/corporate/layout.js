import { BreadcrumbSchema, WebPageSchema, ServiceSchema } from '../../schema';

export const metadata = {
  title: 'Corporate Photography Dubai | Event Photographer & Headshots | BreathART',
  description: 'Corporate photography and event photographer in Dubai & Abu Dhabi: executive headshots, team photos, conferences, launches and award nights. Photo, film and reels.',
  alternates: {
    canonical: '/services/corporate',
  },
  openGraph: {
    title: 'Corporate Photography Dubai | Event Photographer & Headshots | BreathART',
    description: 'Corporate photography and event photographer in Dubai & Abu Dhabi: executive headshots, team photos, conferences, launches and award nights. Photo, film and reels.',
    url: 'https://www.breathartstudio.com/services/corporate',
    images: [
      {
        url: '/assets/corporate-events/dell-forum.webp',
        alt: 'Corporate event photography in Dubai by BreathART',
      },
    ],
  },
  twitter: {
    title: 'Corporate Photography Dubai | Event Photographer & Headshots | BreathART',
    description: 'Corporate photography and event photographer in Dubai & Abu Dhabi: executive headshots, team photos, conferences, launches and award nights. Photo, film and reels.',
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
