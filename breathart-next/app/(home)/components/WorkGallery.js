'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from '../home.module.css';

const NB = '/assets/services/newborn/newborn-and-maternity/';

const W = '/assets/gallery/wedding/';
const C = '/assets/gallery/corporate/';

// Every item shows under its own category tab (no "All" tab).
const F = '/assets/gallery/family/';
const E = '/assets/gallery/event/';
const G = '/assets/gallery/newborn/';

const items = [
  { src: `${W}breathart-pre-wedding-burj-khalifa-pink-gown.webp`, alt: 'Pre-wedding couple below the Burj Khalifa', cat: 'Wedding', home: true },
  { src: `${NB}8th.jpeg`, alt: 'Sleeping newborn on a soft white fur', cat: 'Newborn', home: true },
  { src: '/assets/corporate-events/ypo-award.webp', alt: 'Award moment at a corporate event in Dubai', cat: 'Corporate', home: true },
  { src: '/assets/hero/2_optimized.webp', alt: 'Bride and groom under a floral arch', cat: 'Wedding', home: true },
  { src: `${F}photo-32.webp`, alt: 'Black and white family portrait with newborn', cat: 'Family', home: true },
  { src: '/assets/corporate-events/poster-ai-everything.webp', alt: 'AI Everything event in Abu Dhabi', cat: 'Corporate', home: true },
  { src: `${W}breathart-couple-shoot-museum-of-the-future-lift.webp`, alt: 'Couple shoot at the Museum of the Future', cat: 'Wedding', home: true },
  { src: `${NB}lp-sunflower-chair.webp`, alt: 'Baby in a sunflower themed setup', cat: 'Newborn', home: true },
  { src: '/assets/corporate-events/ypo-panel.webp', alt: 'Panel discussion at a networking event in Dubai', cat: 'Corporate', home: true },
  { src: `${W}breathart-couple-shoot-heritage-carved-door.webp`, alt: 'Couple by a carved heritage door in Old Dubai', cat: 'Wedding', home: true },
  { src: `${F}bk-parents-forehead.webp`, alt: 'Parents forehead to forehead holding their sleeping newborn', cat: 'Family', home: true },
  { src: `${E}pexels-panditwiguna-2788487.webp`, alt: 'Elegant event table setup', cat: 'Events', home: true },

  // Wedding & couple
  { src: `${W}breathart-couple-shoot-picnic-guitar.webp`, alt: 'Romantic couple picnic with a guitar', cat: 'Wedding' },
  { src: `${W}breathart-pre-wedding-red-dress-angel-wings-burj-khalifa.webp`, alt: 'Pre-wedding couple at the angel wings in Downtown Dubai', cat: 'Wedding' },
  { src: `${W}breathart-couple-shoot-beach-lift.webp`, alt: 'Couple beach shoot in Dubai', cat: 'Wedding' },
  { src: `${W}breathart-couple-shoot-vintage-trolley-floral.webp`, alt: 'Couple on the vintage Dubai Trolley', cat: 'Wedding' },

  // Corporate
  { src: '/assets/corporate-events/dell-forum.webp', alt: 'Dell Technologies Forum', cat: 'Corporate' },
  { src: '/assets/corporate-events/yda-launch.webp', alt: 'Car launch event in Dubai', cat: 'Corporate' },
  { src: '/assets/corporate-events/exhibition-crowd.webp', alt: 'Exhibition visitors in Dubai', cat: 'Corporate' },
  { src: '/assets/corporate-events/ypo-guests.webp', alt: 'Guests at a corporate evening event', cat: 'Corporate' },

  // Newborn
  { src: `${G}A98C22F0-2F0E-4A32-B285-1E23FB0AD1E3.webp`, alt: 'Newborn in a honey bee outfit', cat: 'Newborn' },
  { src: `${G}BK-108_LORRIE_890_.jpg.webp`, alt: 'Smiling baby in a white knitted hat', cat: 'Newborn' },
  { src: `${G}BK-62_LORI_244_-_Copy.jpg.webp`, alt: 'Newborn sleeping in a white hat', cat: 'Newborn' },
  { src: `${G}BK_264_SABRINA_338_.jpg_filename_UTF_8_BK_264_SABRINA_338_.jpg.webp`, alt: 'Smiling newborn curled on white fur', cat: 'Newborn' },
  { src: `${NB}th-moon-teddies.webp`, alt: 'Newborn on a moon pillow with knitted teddies', cat: 'Newborn' },
  { src: `${NB}th-starry-night.webp`, alt: 'Newborn in a starry night basket setup', cat: 'Newborn' },
  { src: `${G}bk-hand-cradle.webp`, alt: 'Newborn cradled in a parent\'s hand on white', cat: 'Newborn' },
  { src: `${G}bk-pink-hammock.webp`, alt: 'Sleeping newborn in a pink knit hat in a hanging wrap with a teddy', cat: 'Newborn' },

  // Family
  { src: `${F}cake-smash-girl-crawling-smile.webp`, alt: 'Cake smash first birthday shoot in our studio', cat: 'Family' },
  { src: `${F}maternity-couple-dance-twirl.webp`, alt: 'Maternity couple shoot in Dubai', cat: 'Family' },
  { src: `${F}family-girl-golden-wings-burj-khalifa.webp`, alt: 'Family photoshoot at the golden wings in Downtown Dubai', cat: 'Family' },
  { src: `${F}cake-smash-lavender-arms-up.webp`, alt: 'Outdoor lavender cake smash shoot', cat: 'Family' },
  { src: `${F}IMG_9770.webp`, alt: 'Parents cuddling their newborn', cat: 'Family' },
  { src: `${F}IMG_9773.webp`, alt: 'Family studio portrait with a newborn', cat: 'Family' },
  { src: `${F}bk-102-taise.webp`, alt: 'Smiling parents holding their baby', cat: 'Family' },
  { src: `${F}img_1263.webp`, alt: 'Black and white portrait of parents with their baby', cat: 'Family' },
  { src: `${NB}lp-family.webp`, alt: 'Parents with their newborn in soft window light', cat: 'Family' },
  { src: `${NB}20.jpeg`, alt: 'Mother and father with their newborn daughter', cat: 'Family' },


  // Events
  { src: `${E}WhatsApp_Image_2026-06-25_at_17.28.30.webp`, alt: 'Outdoor dinner event setup at sunset', cat: 'Events' },
  { src: `${E}chuttersnap-aEnH4hJ_Mrs-unsplash.webp`, alt: 'Event dinner table with flowers', cat: 'Events' },
  { src: `${E}pexels-b_s-media-production-568838161-34171711.webp`, alt: 'Guest in traditional Emirati dress at an event', cat: 'Events' },
  { src: `${E}pexels-caleboquendo-11329860.webp`, alt: 'Audience at a conference', cat: 'Events' },
  { src: `${E}pexels-cherubs-22669860.webp`, alt: 'Stage lights over a large event audience', cat: 'Events' },
  { src: `${E}pexels-miriam-salgado-157461221-10733219_1.webp`, alt: 'Beach event seating setup', cat: 'Events' },
  { src: `${E}pexels-miriam-salgado-157461221-10733602_1.webp`, alt: 'Beach ceremony arch with flowers', cat: 'Events' },
];

const filters = ['Newborn', 'Family', 'Wedding', 'Corporate', 'Events'];

export default function WorkGallery() {
  const [active, setActive] = useState(filters[0]);
  const shown = items.filter((i) => i.cat === active);

  return (
    <>
      <div className={styles.filters} role="tablist" aria-label="Filter gallery">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={active === f}
            className={`${styles.filterBtn} ${active === f ? styles.filterActive : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className={styles.gallery}>
        {shown.map((i) => (
          <figure key={i.src} className={styles.galleryItem}>
            <Image src={i.src} alt={i.alt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" style={{ objectFit: 'cover' }} />
          </figure>
        ))}
      </div>
    </>
  );
}
