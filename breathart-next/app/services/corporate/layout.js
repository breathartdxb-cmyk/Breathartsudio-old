import { BreadcrumbSchema, WebPageSchema, ServiceSchema } from '../../schema';

export const metadata = {
  title: 'Corporate & Event Photography Dubai & Abu Dhabi | BreathART',
  description: 'Corporate headshots, team photos, conferences, product launches, award nights and company events in Dubai & Abu Dhabi. Photo and video, on-site or in studio.',
  alternates: {
    canonical: '/services/corporate',
  },
  openGraph: {
    title: 'Corporate & Event Photography Dubai & Abu Dhabi | BreathART',
    description: 'Corporate headshots, team photos, conferences, product launches, award nights and company events in Dubai & Abu Dhabi. Photo and video, on-site or in studio.',
    url: 'https://www.breathartstudio.com/services/corporate',
    images: [
      {
        url: '/assets/gallery/corporate/pexels-ono-kosuki-5648103.webp',
        width: 1200,
        height: 630,
        alt: 'Corporate and event photography in Dubai',
      },
    ],
  },
  twitter: {
    title: 'Corporate & Event Photography Dubai & Abu Dhabi | BreathART',
    description: 'Corporate headshots, team photos, conferences, product launches, award nights and company events in Dubai & Abu Dhabi. Photo and video, on-site or in studio.',
    images: ['/assets/gallery/corporate/pexels-ono-kosuki-5648103.webp'],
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
