'use client';
 
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm, ValidationError } from '@formspree/react';
import {
  Shield,
  Heart,
  Sparkles,
  Home,
  Users,
  Wallet,
  Star,
  Phone,
  MessageCircle,
  ChevronDown,
  CalendarHeart,
  Camera,
  Images,
  Check,
  MapPin,
} from 'lucide-react';
import styles from './page.module.css';
 
/* ------------------------------------------------------------------ */
/*  Content — edit text, prices and photos here                        */
/* ------------------------------------------------------------------ */
 
const IMG = '/assets/services/newborn/newborn-and-maternity/';
 
const PHONE_DISPLAY = '+971 52 640 0679';
const PHONE_LINK = 'tel:+971526400679';
const WHATSAPP_LINK =
  'https://wa.me/971526400679?text=' +
  encodeURIComponent("Hi BreathArt! I'd like to know about newborn photoshoot packages and available dates.");
const STARTING_PRICE = 'AED 499';
 
// Studio location — taken from the map on the Contact page. Please confirm.
const STUDIO_AREA = 'Al Qusais 1, Dubai';
const STUDIO_LANDMARK = 'Near Pasons Supermarket (Noor Al Qusais)';
const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Pasons Supermarket Al Qusais 1 Dubai');
// Opening hours — fill in to show them on the page, e.g. 'Daily, 10am – 8pm'
const OPENING_HOURS = '';
 
const trustPoints = [
  { icon: Star, text: '12+ Years Experience' },
  { icon: Users, text: 'Female Photographer on Request' },
  { icon: Shield, text: 'Trained Newborn Photographers' },
  { icon: Wallet, text: 'Transparent Pricing' },
  { icon: Home, text: 'Studio or At-Home' },
];
 
const reasons = [
  {
    icon: Shield,
    title: 'Safety comes first',
    text: 'Every pose is handled by photographers trained in newborn safety. Your baby is never forced into a position, and comfort always comes before the shot.',
  },
  {
    icon: Heart,
    title: 'Gentle, caring team',
    text: 'Our trained photographers and assistants work slowly and calmly, with plenty of breaks for feeding, cuddles and changes. Prefer a female photographer? Just ask when you book.',
  },
  {
    icon: Sparkles,
    title: 'Props & outfits included',
    text: 'Wraps, bonnets, baskets, headbands and themed setups are all provided. You just bring your baby.',
  },
  {
    icon: Home,
    title: 'The studio comes to you',
    text: "Can't travel with a newborn? Our team arrives at your home on time with everything needed for a beautiful shoot.",
  },
];
 
const themes = [
  { src: `${IMG}th-honey-bear.webp`, name: 'Honey Bear', note: 'Mustard knits and fresh lemons' },
  { src: `${IMG}th-little-lion.webp`, name: 'Little Lion', note: 'Knitted lion mane with a tiny tail' },
  { src: `${IMG}th-lavender-bloom.webp`, name: 'Lavender Bloom', note: 'Pink bear bonnet with lavender flowers' },
  { src: `${IMG}th-red-rose-bow.webp`, name: 'Red Rose Bow', note: 'A bright red bow and a bed of roses' },
  { src: `${IMG}th-starry-night.webp`, name: 'Starry Night', note: 'Dreamy clouds and twinkling stars' },
  { src: `${IMG}th-honey-bee.webp`, name: 'Little Honey Bee', note: 'Sunny yellow and the sweetest smiles' },
  { src: `${IMG}th-dreamy-pony.webp`, name: 'Dreamy Pony', note: 'Soft neutrals with moon and clouds' },
  { src: `${IMG}th-moon-teddies.webp`, name: 'Moon & Teddies', note: 'Cosy knits and tiny crochet friends' },
  { src: `${IMG}th-little-sailor.webp`, name: 'Little Sailor', note: 'Welcome aboard, by the seaside' },
  { src: `${IMG}1photo.jpeg`, name: 'Arabian Heritage', note: 'Lanterns, dallah and golden accents' },
  { src: `${IMG}th-floral-swing.webp`, name: 'Floral Swing', note: 'Blooming flowers and warm colours' },
  { src: `${IMG}th-pink-bunny.webp`, name: 'Pink Bunny', note: 'Pastel knits with a little bunny' },
  { src: `${IMG}th-cream-cocoon.webp`, name: 'Cream Cocoon', note: 'Soft knit wrap and a sleepy cap' },
  { src: `${IMG}th-blush-wrap.webp`, name: 'Blush Wrap', note: 'Soft peach wrap with a little bow' },
  { src: `${IMG}th-lace-basket.webp`, name: 'Lace Basket', note: 'White lace and tulle with lavender flowers' },
  { src: `${IMG}th-peach-dream.webp`, name: 'Peach Dream', note: 'A flowing peach wrap and a tiny white bow' },
  { src: `${IMG}th-little-wizard.webp`, name: 'Little Wizard', note: 'Round glasses, a wand and a stack of old books' },
  { src: `${IMG}th-seashell.webp`, name: 'Seashell Princess', note: 'Pearly shell, coral and soft roses' },
  { src: `${IMG}th-butterfly.webp`, name: 'Butterfly Dreams', note: 'Pastel wings framed with flowers' },
  { src: `${IMG}th-sunflower-bouquet.webp`, name: 'Sunflower Bouquet', note: 'Wrapped like a bunch of sunshine' },
];
 
const steps = [
  {
    icon: CalendarHeart,
    title: 'Reserve during pregnancy',
    text: 'Send us your due date. We pencil you in and confirm the exact day once your little one arrives.',
  },
  {
    icon: Camera,
    title: 'A calm, unhurried session',
    text: 'In our warm studio or at your home. We follow your baby’s rhythm: feeding, settling and sleeping.',
  },
  {
    icon: Images,
    title: 'Receive your gallery',
    text: 'Hand-edited portraits ready to share, print and keep forever.',
  },
];
 
const testimonials = [
  {
    text: 'Great service and professional staff! Prajith and Gladson were great with the baby and calmed her down to settle for the photoshoot. I would highly recommend them!',
    author: 'Arsalan A.',
    location: 'Google review',
  },
  {
    text: 'Did a newborn photoshoot, mobile service. What an amazing and highly professional team…',
    author: 'Anisah A.',
    location: 'Google review',
  },
  {
    text: 'Best experience with the team. Prajith & Gladson were very patient and co-operative. We highly recommend them. Thank you team.',
    author: 'Neha J.',
    location: 'Google review',
  },
];
 
const faqs = [
  {
    q: 'When is the best time for a newborn photoshoot?',
    a: 'The first 5–14 days are ideal. Babies sleep deeply and curl naturally into those classic newborn poses. We still photograph older babies beautifully, so just get in touch.',
  },
  {
    q: 'Is the session safe for my baby?',
    a: 'Yes. Our photographers are trained in newborn handling, the studio is kept warm and clean, and we never force a pose. Parents are welcome to stay close throughout.',
  },
  {
    q: 'Can you come to our home?',
    a: 'Absolutely. Our team brings lighting, props and outfits to your home, so you and your baby can stay comfortable. Home sessions are available across the UAE. A travel charge may apply for home sessions, depending on your location.',
  },
  {
    q: 'Can parents and siblings be in the photos?',
    a: 'Of course. Family and sibling portraits are a lovely part of the session, and we will guide everyone through relaxed, natural poses.',
  },
  {
    q: 'What do we need to bring?',
    a: 'Just your baby, a feed and anything that helps them settle. Themes, wraps, outfits and props are all provided.',
  },
  {
    q: 'How much does a newborn photoshoot cost?',
    a: `Newborn packages start from ${STARTING_PRICE} (Basic). Silver Nest is AED 699, Golden Nest AED 999 and Diamond Nest AED 1,800. A travel charge may apply for home sessions, depending on your location. You can pay later with Tabby or Tamara.`,
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};
 
const galleryStrip = [
  `${IMG}lp-honey-bear.webp`,
  `${IMG}lp-little-lion.webp`,
  `${IMG}lp-puppy-pals.webp`,
  `${IMG}lp-lavender-bloom.webp`,
  `${IMG}lp-red-rose-bow.webp`,
  '/assets/gallery/newborn/bk-hand-cradle.webp',
  '/assets/gallery/newborn/bk-pink-hammock.webp',
  `${IMG}8th.jpeg`,
  `${IMG}lp-smile-bucket.webp`,
  `${IMG}12.jpeg`,
  `${IMG}lp-nautical.webp`,
  `${IMG}10photo.jpeg`,
  `${IMG}lp-sunglasses.webp`,
  `${IMG}lp-wizard.webp`,
  `${IMG}15photo.jpeg`,
  `${IMG}lp-football.webp`,
  `${IMG}lp-theo.webp`,
  `${IMG}lp-moon-bowl.webp`,
  `${IMG}lp-pink-smile.webp`,
  `${IMG}lp-sunflower-chair.webp`,
  `${IMG}lp-blue-teddy.webp`,
  `${IMG}lp-cloud-boat.webp`,
  `${IMG}lp-krishna-basket.webp`,
  `${IMG}lp-ramadan-cream.webp`,
  `${IMG}lp-star-swing.webp`,
];
 
/* ------------------------------------------------------------------ */
 
function BookingForm({ id }) {
  const [state, handleSubmit] = useForm('meebwbzz');
 
  useEffect(() => {
    if (state.succeeded) window.location.href = '/thank-you';
  }, [state.succeeded]);
 
  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input type="hidden" name="service" value="newborn" />
      <input type="hidden" name="source" value="Newborn landing page" />
 
      <label className={styles.field}>
        <span>Your name</span>
        <input type="text" name="name" required autoComplete="name" placeholder="e.g. Aisha" />
      </label>
 
      <label className={styles.field}>
        <span>WhatsApp / phone</span>
        <input type="tel" name="phone" required autoComplete="tel" placeholder="+971 5X XXX XXXX" />
      </label>
      <ValidationError field="phone" prefix="Phone" errors={state.errors} className={styles.error} />
 
      <div className={styles.fieldRow}>
        <label className={styles.field}>
          <span>Due date / baby&apos;s birth date</span>
          <input type="date" name="baby_date" />
        </label>
        <label className={styles.field}>
          <span>Session location</span>
          <select name="location" defaultValue="Studio">
            <option>Studio</option>
            <option>At my home</option>
            <option>Not sure yet</option>
          </select>
        </label>
      </div>
 
      <label className={styles.field}>
        <span>Email (optional)</span>
        <input type="email" name="email" autoComplete="email" placeholder="you@example.com" />
      </label>
      <ValidationError field="email" prefix="Email" errors={state.errors} className={styles.error} />
 
      <button type="submit" className={styles.btnPrimary} disabled={state.submitting} id={`${id}-submit`}>
        {state.submitting ? 'Sending…' : 'Check Availability'}
      </button>
      <p className={styles.formNote}>We reply within a few hours. No spam, ever.</p>
    </form>
  );
}
 
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${styles.faqItem} ${open ? styles.faqOpen : ''}`}>
      <button type="button" className={styles.faqQ} onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{q}</span>
        <ChevronDown size={20} />
      </button>
      <div className={styles.faqA}>
        <p>{a}</p>
      </div>
    </div>
  );
}
 
const guides = [
  { href: '/blog/newborn-photoshoot-price-dubai', title: 'Newborn photoshoot prices in Dubai', text: 'What studio and home sessions cost, and what is included.' },
  { href: '/blog/newborn-photography-safety-guide-uae', title: 'Is newborn photography safe?', text: 'How we pose, warm and handle babies during a session.' },
  { href: '/blog/at-home-newborn-photography-dubai', title: 'At-home newborn sessions', text: 'How a home shoot works and how to get your room ready.' },
  { href: '/blog/how-to-choose-newborn-photographer-dubai', title: 'How to choose a newborn photographer', text: 'Seven things to check before you book anyone.' },
  { href: '/blog/newborn-photoshoot-themes-ideas-dubai', title: 'Newborn photoshoot themes', text: 'Popular setups Dubai parents choose, with photos.' },
  { href: '/blog/newborn-photographer-abu-dhabi', title: 'Newborn photographer in Abu Dhabi', text: 'Home sessions for families in Abu Dhabi.' },
];

export default function NewbornLandingPage() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {/* On phones the sticky bar below replaces the site-wide floating buttons */}
      <style>{`@media (max-width: 640px) { .whatsapp-float { display: none !important; } .payment-float-banner { display: none !important; } }`}</style>
 
      {/* ---------- Top bar ---------- */}
      <header className={styles.topbar}>
        <Link href="/" className={styles.logo}>
          BreathArt<span>Studio</span>
        </Link>
        <div className={styles.topbarActions}>
          <span className={styles.topbarHome}>
            <Home size={16} /> Home sessions available
          </span>
          <a href={PHONE_LINK} className={styles.topbarPhone}>
            <Phone size={16} /> {PHONE_DISPLAY}
          </a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.btnSmall}>
            WhatsApp Us
          </a>
        </div>
      </header>
 
      {/* ---------- Hero ---------- */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <span className={styles.eyebrow}>From {STARTING_PRICE} · Home sessions across the UAE</span>
          <h1 className={styles.heroTitle}>
            Newborn Photography
            <em> in Dubai</em>
          </h1>
          <p className={styles.heroTagline}>Their first days pass in a breath. Keep them forever.</p>
          <p className={styles.heroLead}>
            Gentle, baby-safe newborn photoshoots by a caring, trained team, in our cosy Dubai studio or in the comfort of
            your home. Female photographer available on request.
          </p>
 
          <div className={styles.homeBanner}>
            <div className={styles.homeIcon}><Home size={22} /></div>
            <div>
              <strong>The studio comes to your home</strong>
              <span>Can&apos;t travel with a newborn? Our team arrives with lighting, props &amp; outfits, so your baby never leaves home. Home sessions available across the UAE.</span>
            </div>
          </div>
 
          <ul className={styles.heroChecks}>
            <li><Check size={18} /> All props, wraps &amp; outfits included</li>
            <li><Check size={18} /> Trained in safe newborn posing</li>
            <li><Check size={18} /> Parents &amp; siblings welcome</li>
          </ul>
 
          <div className={styles.priceRow}>
            <div className={styles.priceTag}>
              <span>Packages from</span>
              <strong>{STARTING_PRICE}</strong>
            </div>
            <div className={styles.payLater}>
              <span>Pay later with</span>
              <Image src="/assets/logo/tabby-logo.svg" alt="Tabby" width={63} height={36} />
              <Image src="/assets/logo/tamara-logo.webp" alt="Tamara" width={63} height={36} />
            </div>
          </div>
 
          <div className={styles.heroCtas}>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary} id="hero-whatsapp">
              <MessageCircle size={18} /> WhatsApp Us Now
            </a>
            <a href="#book" className={styles.btnGhost}>Check Availability</a>
          </div>
        </div>
 
        <div className={styles.heroMedia}>
          <div className={styles.heroImgMain}>
            <Image
              src={`${IMG}lp-hero-newborn-smile-bow.webp`}
              alt="Smiling newborn baby girl with a bow headband, sleeping on a soft peach wrap, photographed by BreathART in Dubai"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 45vw"
              style={{ objectFit: 'cover', objectPosition: '42% center' }}
            />
          </div>
          <div className={styles.heroImgSmall}>
            <Image
              src={`${IMG}lp-hands.webp`}
              alt="Newborn safely cradled in gentle hands"
              fill
              sizes="200px"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className={styles.ratingCard}>
            <div className={styles.stars}>
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <span>Loved by Dubai parents</span>
          </div>
          <div className={styles.homeCard}>
            <Home size={18} />
            <span>We come to<br />your home</span>
          </div>
        </div>
      </section>
 
      {/* ---------- Trust strip ---------- */}
      <section className={styles.trust} aria-label="Why BreathArt">
        {trustPoints.map(({ icon: Icon, text }) => (
          <div key={text} className={styles.trustItem}>
            <Icon size={18} />
            <span>{text}</span>
          </div>
        ))}
      </section>
 
      {/* ---------- Gallery strip ---------- */}
      <section className={styles.strip} aria-label="Newborn portfolio">
        <div className={styles.stripTrack}>
          {[...galleryStrip, ...galleryStrip].map((src, i) => (
            <div key={i} className={styles.stripItem}>
              <Image src={src} alt="BreathArt newborn portrait" fill sizes="280px" style={{ objectFit: 'cover' }} />
            </div>
          ))}
        </div>
      </section>
 
      {/* ---------- Why us ---------- */}
      <section className={styles.section}>
        <div className={styles.split}>
          <div className={styles.splitMedia}>
            <Image
              src={`${IMG}newborn-tiny-details.webp`}
              alt="Close-up newborn details: lips, hand, feet and ear"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div>
            <span className={styles.eyebrow}>Why parents choose us</span>
            <h2 className={styles.h2}>Calm, careful and made around your baby</h2>
            <p className={styles.lead}>
              The first few weeks fly by: tiny fingers, soft yawns and sleepy smiles that change almost overnight. We
              capture your baby exactly as they are, calm, natural and full of character.
            </p>
            <div className={styles.reasons}>
              {reasons.map(({ icon: Icon, title, text }) => (
                <div key={title} className={styles.reason}>
                  <div className={styles.reasonIcon}><Icon size={22} /></div>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
 
      {/* ---------- Themes ---------- */}
      <section className={`${styles.section} ${styles.tinted}`} id="themes">
        <div className={styles.center}>
          <span className={styles.eyebrow}>Choose your style</span>
          <h2 className={styles.h2}>Signature newborn themes</h2>
          <p className={styles.lead}>
            Every setup is styled in-house with baby-safe props. Pick a favourite, mix a few, or ask us for something
            custom.
          </p>
        </div>
        <div className={styles.themes}>
          {themes.map((t) => (
            <figure key={t.name} className={styles.theme}>
              <div className={styles.themeImg}>
                <Image src={t.src} alt={`${t.name} newborn photoshoot theme`} fill sizes="(max-width: 600px) 50vw, 25vw" style={{ objectFit: 'cover' }} />
              </div>
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className={styles.center}>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
            <MessageCircle size={18} /> Ask about a theme
          </a>
        </div>
      </section>
 
      {/* ---------- How it works ---------- */}
      <section className={styles.section}>
        <div className={styles.center}>
          <span className={styles.eyebrow}>Simple from start to finish</span>
          <h2 className={styles.h2}>How it works</h2>
        </div>
        <ol className={styles.steps}>
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={styles.step}>
              <span className={styles.stepNum}>{i + 1}</span>
              <Icon size={26} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className={styles.tip}>
          <strong>Tip:</strong> the first 5–14 days are the sweetest time for newborn photos, so book while you&apos;re
          still expecting.
        </p>
      </section>
 
      {/* ---------- Testimonials ---------- */}
      <section className={`${styles.section} ${styles.dark}`}>
        <div className={styles.center}>
          <div className={styles.starsLarge}>
            {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={22} fill="currentColor" />)}
          </div>
          <h2 className={styles.h2}>What Dubai parents say</h2>
          <p className={styles.lead}>Rated 4.8 out of 5 on Google</p>
        </div>
        <div className={styles.reviews}>
          {testimonials.map((t) => (
            <blockquote key={t.author} className={styles.review}>
              <p>“{t.text}”</p>
              <footer>
                <strong>{t.author}</strong> · {t.location}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
 
      {/* ---------- Booking ---------- */}
      <section className={styles.section} id="book">
        <div className={styles.bookWrap}>
          <div className={styles.bookInfo}>
            <span className={styles.eyebrow}>Book early — newborn dates are planned around your due date</span>
            <h2 className={styles.h2}>Reserve your baby&apos;s session</h2>
            <p className={styles.lead}>
              Share a few details and our team will contact you within a few hours with available dates and package
              options.
            </p>
            <div className={styles.bookImg}>
              <Image
                src={`${IMG}lp-family.webp`}
                alt="Parents with their newborn during a family photoshoot in Dubai"
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
                style={{ objectFit: 'cover', objectPosition: 'center 45%' }}
              />
            </div>
            <div className={styles.location}>
              <div className={styles.locationIcon}><MapPin size={22} /></div>
              <div>
                <strong>BreathArt Studio · {STUDIO_AREA}</strong>
                <span>{STUDIO_LANDMARK}</span>
                {OPENING_HOURS && <span>Open: {OPENING_HOURS}</span>}
                <span>Or we come to your home.</span>
                <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">Get directions →</a>
              </div>
            </div>
            <div className={styles.contactLinks}>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} /> WhatsApp us
              </a>
              <a href={PHONE_LINK}>
                <Phone size={18} /> {PHONE_DISPLAY}
              </a>
            </div>
          </div>
          <div className={styles.formCard}>
            <h3>Check availability</h3>
            <p>Packages from <strong>{STARTING_PRICE}</strong> · Pay later with Tabby or Tamara</p>
            <BookingForm id="main" />
          </div>
        </div>
      </section>
 
      {/* ---------- FAQ ---------- */}
      <section className={`${styles.section} ${styles.tinted}`}>
        <div className={styles.center}>
          <span className={styles.eyebrow}>Good to know</span>
          <h2 className={styles.h2}>Questions parents ask</h2>
        </div>
        <div className={styles.faq}>
          {faqs.map((f) => <FaqItem key={f.q} {...f} />)}
        </div>
      </section>
 
      {/* ---------- Guides for parents ---------- */}
      <section className={styles.section}>
        <div className={styles.center}>
          <span className={styles.eyebrow}>Guides for parents</span>
          <h2 className={styles.h2}>Planning your newborn photoshoot</h2>
        </div>
        <ul className={styles.guides}>
          {guides.map((g) => (
            <li key={g.href}>
              <Link href={g.href} className={styles.guide}>
                <strong>{g.title}</strong>
                <span>{g.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className={styles.final}>
        <div className={styles.finalInner}>
          <h2>They&apos;ll only be this small once.</h2>
          <p>Book your newborn photoshoot in Dubai today. Packages from {STARTING_PRICE}.</p>
          <div className={styles.heroCtas}>
            <a href="#book" className={styles.btnPrimary}>Check Availability</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.btnLight}>
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
 
      {/* ---------- Mobile sticky bar ---------- */}
      <div className={styles.stickyBar}>
        <a href={PHONE_LINK} className={styles.stickyCall}><Phone size={18} /> Call</a>
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.stickyWa}>
          <MessageCircle size={18} /> WhatsApp
        </a>
        <a href="#book" className={styles.stickyBook}>Book</a>
      </div>
    </main>
  );
}
 
