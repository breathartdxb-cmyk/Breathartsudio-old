import { BreadcrumbSchema, WebPageSchema, ServiceSchema } from '../../schema';

export const metadata = {
  title: 'Event Photographer Dubai | Corporate & Private Events | BreathART',
  description: 'Event photography and video in Dubai & Abu Dhabi: conferences, exhibitions, launches, award nights, birthdays and baby showers. Packages from AED 1,299.',
  alternates: {
    canonical: '/services/events',
  },
  openGraph: {
    title: 'Event Photographer Dubai | Corporate & Private Events | BreathART',
    description: 'Event photography and video in Dubai & Abu Dhabi: conferences, exhibitions, launches, award nights, birthdays and baby showers. Packages from AED 1,299.',
    url: 'https://www.breathartstudio.com/services/events',
    images: [
      {
        url: '/assets/corporate-events/ypo-networking.webp',
        width: 1400,
        height: 788,
        alt: 'BreathArt Event Photography Dubai',
      },
    ],
  },
  twitter: {
    title: 'Event Photographer Dubai | Corporate & Private Events | BreathART',
    description: 'Event photography and video in Dubai & Abu Dhabi: conferences, exhibitions, launches, award nights, birthdays and baby showers. Packages from AED 1,299.',
    images: ['/assets/corporate-events/ypo-networking.webp'],
  },
};

export default function EventsLayout({ children }) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services' },
          { name: 'Event Photography', url: '/services/events' },
        ]}
      />
      <ServiceSchema
        services={[
          { name: 'Event Photography Dubai', description: 'Comprehensive event photography covering speakers, networking, and key milestones.', url: '/services/events' },
          { name: 'Event Videography Dubai', description: 'Highlight films and social reels for corporate events and private celebrations.', url: '/services/events' },
        ]}
      />
      <WebPageSchema
        name="Event Photographer Dubai: Corporate & Private Events"
        description="Event photography and videography for conferences, exhibitions, launches, birthdays and baby showers in Dubai and the UAE."
        url="/services/events"
      />
      {children}
    </>
  );
}
