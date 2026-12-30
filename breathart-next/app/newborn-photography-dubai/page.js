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
import { SEASON_ON, SeasonalStyles, XmasBar, FullHero, Snow, NewbornGallery, NewbornPackages } from '@/components/NewbornSeasonal';
 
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
 
const familyMoments = [
  { src: `${IMG}fam-parents-forehead-touch-newborn.webp`, alt: "Parents touching foreheads while cradling their newborn, studio family photo in Dubai", wide: true },
  { src: `${IMG}fam-forehead-touch-baby-in-arms.webp`, alt: "Mum and dad forehead to forehead with their sleeping baby between them", wide: false },
  { src: `${IMG}fam-dad-kissing-baby-hand.webp`, alt: "Dad kissing his newborn's tiny hand while mum holds the baby", wide: false },
  { src: `${IMG}fam-mum-cheek-to-cheek-baby.webp`, alt: "Smiling mum holding her sleeping baby cheek to cheek", wide: false },
  { src: `${IMG}fam-dad-mum-cuddle-newborn.webp`, alt: "Dad and mum cuddling their newborn, smiling at each other", wide: false },
  { src: `${IMG}fam-newborn-cream-wrap-overhead.webp`, alt: "Sleeping newborn in a cream wrap and hat, photographed from above", wide: true },
  { src: `${IMG}fam-family-smiling-portrait.webp`, alt: "Smiling parents holding their swaddled newborn, white studio portrait", wide: true },
  { src: `${IMG}fam-mum-nose-kiss-baby.webp`, alt: "Mum touching noses with her sleeping baby", wide: false },
  { src: `${IMG}fam-family-embrace-sleeping-baby.webp`, alt: "Family embrace with a sleeping newborn in a knotted cream hat", wide: false },
  { src: `${IMG}fam-baby-girl-headband-portrait.webp`, alt: "Newborn girl with a big blush bow headband looking at the camera", wide: false },
  { src: `${IMG}fam-parents-smiling-over-baby.webp`, alt: "Parents smiling over their newborn in a cream wrap", wide: false },
  { src: `${IMG}fam-baby-girl-headband-awake.webp`, alt: "Awake newborn girl with a blush headband lying on a cream backdrop", wide: true },
  { src: `${IMG}fam-parents-looking-down-at-baby.webp`, alt: "Parents in white looking down at their swaddled newborn", wide: true },
  { src: `${IMG}fam-newborn-close-up-eyes-open.webp`, alt: "Close-up of a newborn with eyes open", wide: false },
  { src: `${IMG}fam-mum-holding-baby-green.webp`, alt: "Mum smiling at her newborn in a sage green outfit", wide: false },
];

const themes = [
  { src: `${IMG}th-starry-night.webp`, name: 'Starry Night', note: 'Dreamy clouds and twinkling stars' },
  { src: `${IMG}th-honey-bee.webp`, name: 'Little Honey Bee', note: 'Sunny yellow and the sweetest smiles' },
  { src: `${IMG}th-dreamy-pony.webp`, name: 'Dreamy Pony', note: 'Soft neutrals with moon and clouds' },
  { src: `${IMG}th-moon-teddies.webp`, name: 'Moon & Teddies', note: 'Cosy knits and tiny crochet friends' },
  { src: `${IMG}th-little-sailor.webp`, name: 'Little Sailor', note: 'Welcome aboard, by the seaside' },
  { src: `${IMG}1photo.webp`, name: 'Arabian Heritage', note: 'Lanterns, dallah and golden accents' },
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
 

// Hero photos (full-screen, sliding). mpos = focus point on phones.
const heroPhotos = [
  { src: `${IMG}hero-nb-smile-bow-wrap.webp`, alt: 'Smiling newborn girl with a bow headband in a peach wrap, photographed by BreathART in Dubai', pos: 'center 55%', mpos: '40% 50%' },
  { src: `${IMG}hero-nb-parents-hands-lifting.webp`, msrc: `${IMG}hero-nb-parents-hands-mobile.webp`, alt: "Mum and dad's hands lifting their sleeping newborn against a white background", pos: 'center 55%', mpos: '18% 60%' },
  { src: `${IMG}hero-nb-lace-wrap-bow.webp`, alt: 'Sleeping newborn girl with a bow headband under a cream lace wrap', pos: 'center 40%', mpos: '50% 40%' },
];

const nbGallery = [
  { src: `${IMG}nbg-smiling-newborn-sleepy-hat.webp`, alt: "Smiling sleeping newborn resting chin on hands in a cream sleepy hat, BreathART newborn studio Dubai", pos: 'center 45%' },
  { src: `${IMG}nbg-parents-forehead-newborn-white.webp`, alt: "Parents in white touching foreheads while holding their newborn, studio newborn photoshoot in Dubai", pos: '55% center' },
  { src: `${IMG}nbg-hands-holding-newborn-headband.webp`, alt: "Mum and dad's hands holding their swaddled newborn girl with a cream headband", pos: '45% center' },
  { src: `${IMG}nbg-mum-newborn-pink-teddy-bonnet.webp`, alt: "Mum in a pink dress cuddling her sleeping newborn in a pink teddy bonnet", pos: 'center 40%' },
  { src: `${IMG}nbg-awake-baby-muslin-wrap.webp`, alt: "Wide-eyed newborn lying on a cream backdrop under a muslin wrap", pos: 'center' },
  { src: `${IMG}nbg-mum-white-dress-cuddle.webp`, alt: "Mum in a white lace dress cuddling her sleeping newborn", pos: 'center 30%' },
  { src: `${IMG}nbg-froggy-pose-cream-hat.webp`, alt: "Newborn resting chin on hands in a cream knitted hat", pos: 'center 40%' },
  { src: `${IMG}nbg-sleeping-girl-lace-wrap.webp`, alt: "Sleeping newborn girl with a bow headband under a lace wrap", pos: 'center' },
  { src: `${IMG}nbg-parents-hands-lifting-baby.webp`, alt: "Parents' hands gently lifting their sleeping newborn against a white background", pos: 'center' },
  { src: `${IMG}nbg-mum-baby-black-and-white.webp`, alt: "Black and white portrait of mum gazing at her sleeping newborn", pos: 'center 40%' },
  { src: `${IMG}nbg-parents-cuddle-baby-green.webp`, alt: "Mum and dad cuddling their newborn in a sage green outfit", pos: 'center 40%' },
  { src: `${IMG}nbg-baby-resting-on-dads-hand.webp`, alt: "Awake newborn resting on dad's hand in a cream wrap", pos: '30% 40%' },
  { src: `${IMG}nbg-baby-feet-wedding-rings.webp`, alt: "Newborn feet with mum and dad's wedding rings", pos: 'center' },
  { src: `${IMG}nbg-baby-curled-in-sheer-wrap.webp`, alt: "Newborn curled up in a sheer wrap, floating against white", pos: 'center' },
  { src: `${IMG}nbg-tiny-hand-black-and-white.webp`, alt: "Black and white close-up of a newborn's tiny hand holding mum's finger", pos: 'center 55%' },
  { src: `${IMG}nbg-mum-holding-baby-green.webp`, alt: "Smiling mum holding her newborn in a sage green outfit", pos: 'center 40%' },
  { src: `${IMG}nbg-sleeping-baby-cream-hat.webp`, alt: "Close-up of a sleeping newborn in a cream hat", pos: 'center 45%' },
  { src: `${IMG}nbg-baby-asleep-on-forearm-bw.webp`, alt: "Black and white photo of a newborn asleep along dad's forearm", pos: 'center' },
  { src: `${IMG}nbg-baby-girl-blush-headband.webp`, alt: "Awake newborn girl with a blush headband on a cream backdrop", pos: 'center' },
  { src: `${IMG}nbg-parents-lifting-baby-green.webp`, alt: "Parents lifting their sleeping newborn in a sage green outfit", pos: 'center' },
  { src: `${IMG}nbg-mum-kiss-pink-wrap.webp`, alt: "Mum leaning in to her sleeping newborn girl in a pink wrap and flower headband", pos: 'center 35%' },
];


// Newborn packages shown on this page
const packages = [
  {
    name: 'Basic', tone: 'basic', price: '499', tagline: 'Simple, beautiful newborn memories',
    items: ['1–2 hour session', '20 professionally retouched images', '50+ soft images', '1 premium theme', 'Parents included (up to 5 members)', 'Private online gallery', 'Candid shots'],
  },
  {
    name: 'Silver Nest', tone: 'silver', price: '699', tagline: 'A complete newborn experience',
    items: ['2–3 hour session', '30 professionally retouched images', '100+ RAW images', '1–2 premium themes', 'Parents & siblings included', 'Candid close-up shots', 'One reel video', 'Digital album', 'Passport size photo (digital)'],
  },
  {
    name: 'Golden Nest', tone: 'golden', price: '999', tagline: 'Premium storytelling experience',
    items: ['3 to 4 hour session', '40 professionally retouched images', '80–120 soft images', '3–4 premium themes', 'Full family coverage', 'Signature newborn poses', 'Candid + artistic shots', 'FREE cinematic highlight video', 'Digital album', '3 premium photo frames', 'Passport size photo (digital)'],
  },
  {
    name: 'Diamond Nest', tone: 'diamond', price: '1,800', tagline: 'The ultimate newborn experience',
    items: ['Unlimited session time', '70 professionally retouched images', '4–5 premium themes', 'Full family coverage', 'Signature + creative concept shots', 'FREE cinematic highlight video (2 min)', 'Digital album + premium printed album', '3 premium photo frames', 'Passport size photo (digital)'],
  },
];

// Christmas & New Year announcement (header only). Set SEASON_ON to false in components/NewbornSeasonal.js after the season.
const THEMES_WHATSAPP_LINK =
  'https://wa.me/971526400679?text=' +
  encodeURIComponent("Hi BreathArt! I'd like to see more of your newborn themes.");

const XMAS_WHATSAPP_LINK =
  'https://wa.me/971526400679?text=' +
  encodeURIComponent("Hi BreathArt! I'd like to know about your Christmas & New Year newborn offer.");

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
    q: 'When should I book my newborn photographer in Dubai?',
    a: 'Book during pregnancy, ideally in the third trimester. Send us your due date on WhatsApp and we keep a place for you; once your baby arrives, you message us and we confirm the exact day within the first two weeks.',
  },
  {
    q: 'How long does a newborn session take?',
    a: 'Allow about 2 to 4 hours, depending on the package. Newborn sessions follow the baby\'s rhythm, so we pause for every feed, cuddle and nappy change.',
  },
  {
    q: 'Do you cover Sharjah, Abu Dhabi and the other emirates?',
    a: 'Yes. Our studio is in Al Qusais, Dubai, close to Sharjah, and we do home newborn sessions in Dubai, Sharjah, Ajman, Abu Dhabi and across the UAE. A travel charge may apply, depending on your location.',
  },
  {
    q: 'Can I ask for a lady photographer?',
    a: 'Yes. A female photographer is available on request, which many families prefer for home sessions and for photos that include mum.',
  },
  {
    q: 'When will we receive our photos?',
    a: 'You choose your favourites from the session, and we hand-edit them with soft, natural tones that keep your baby looking like your baby. Your final gallery is ready to share, print and keep.',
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
  `${IMG}15photo.webp`,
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
 
      {SEASON_ON && <SeasonalStyles />}
      {SEASON_ON && <Snow />}
      {SEASON_ON && <XmasBar href={XMAS_WHATSAPP_LINK} />}
      {!SEASON_ON && <SeasonalStyles />}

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
 
      {/* ---------- Hero: full-screen sliding photos + script title ---------- */}
      <FullHero
        images={heroPhotos}
        badge={SEASON_ON && (
          <a href={XMAS_WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="nbf-badge">
            <b aria-hidden="true">✦</b> Christmas &amp; New Year offer is now on
          </a>
        )}
        eyebrow={`From ${STARTING_PRICE} · Home sessions across the UAE`}
        lines={['Newborn', 'Photography', 'in Dubai']}
        tagline="Their first days pass in a breath. Keep them forever."
        ctas={
          <>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="p" id="hero-whatsapp">
              <MessageCircle size={18} /> WhatsApp Us Now
            </a>
            {SEASON_ON ? (
              <a href={XMAS_WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="g">Ask about the Christmas offer</a>
            ) : (
              <a href="#book" className="g">Check Availability</a>
            )}
          </>
        }
        rating="Rated 4.9 on Google"
        info={
          <>
            <p className="nbf-lead">
              Gentle, baby-safe newborn photoshoots by a caring, trained team, in our cosy Dubai studio or in the comfort of
              your home. Female photographer available on request.
            </p>
            <div className={`${styles.homeBanner} nbf-home`}>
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
            <div className="nbf-price">
              <div className={`${styles.priceRow} nbf-row`}>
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
            </div>
          </>
        }
      />


      {/* ---------- Editorial gallery ---------- */}
      <NewbornGallery title="Every tiny detail, every first moment – captured gently, to keep forever." photos={nbGallery} pattern={[3, 2, 3, 2, 3, 2, 'lp']} />

      {/* ---------- Packages ---------- */}
      <NewbornPackages packages={packages} note="Home sessions available across the UAE. A travel charge may apply for home sessions, depending on your location. Pay later with Tabby or Tamara." />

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
          <a href={THEMES_WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="nbt-more" aria-label="75+ real newborn themes – enquire on WhatsApp">
            <strong>75+</strong>
            <em>Real themes</em>
            <span>Styled in-house with baby-safe props</span>
          </a>
        </div>
        <style>{`
          .nbt-more{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:.2rem;min-height:100%;padding:2rem 1rem;border-radius:18px;text-decoration:none;color:#fff;background:linear-gradient(160deg,#b0806f 0%,#845a4b 100%);box-shadow:0 20px 40px -28px rgba(59,35,26,.6);transition:transform .3s ease}
          .nbt-more:hover{transform:translateY(-4px)}
          .nbt-more strong{font-family:var(--serif);font-size:clamp(3.2rem,6vw,5rem);line-height:1;font-weight:600}
          .nbt-more em{font-family:var(--font-brush),cursive;font-style:normal;font-size:clamp(2rem,3.4vw,2.8rem);line-height:1.1;margin-top:.2rem}
          .nbt-more span{font-size:.85rem;opacity:.9;max-width:14rem;margin-top:.5rem}
        `}</style>
        <div className={styles.center}>
          <a href={THEMES_WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
            <MessageCircle size={18} /> Enquire more
          </a>
        </div>
      </section>
 
      {/* ---------- Family moments ---------- */}
      <section className={styles.section} id="family">
        <style dangerouslySetInnerHTML={{ __html: '.fm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;max-width:1320px;margin:0 auto}.fm-grid figure{position:relative;margin:0;border-radius:22px;overflow:hidden;background:#f3ece6;box-shadow:0 18px 40px -28px rgba(59,35,26,.45);aspect-ratio:2/3}.fm-grid figure.fm-wide{grid-column:span 2;aspect-ratio:auto}.fm-grid img{transition:transform 1s ease}.fm-grid figure:hover img{transform:scale(1.04)}@media(max-width:700px){.fm-grid{grid-template-columns:repeat(2,1fr);gap:10px}.fm-grid figure{border-radius:14px}.fm-grid figure.fm-wide{aspect-ratio:3/2}}' }} />
        <div className={styles.center}>
          <span className={styles.eyebrow}>Parents &amp; siblings welcome</span>
          <h2 className={styles.h2}>Family moments with your newborn</h2>
          <p className={styles.lead}>
            Parents and siblings are welcome to join your newborn session. Here are a few of our favourite family moments.
          </p>
        </div>
        <div className="fm-grid">
          {familyMoments.map((f) => (
            <figure key={f.src} className={f.wide ? 'fm-wide' : undefined}>
              <Image src={f.src} alt={f.alt} fill sizes={f.wide ? '(max-width: 700px) 100vw, 50vw' : '(max-width: 700px) 50vw, 25vw'} style={{ objectFit: 'cover' }} />
            </figure>
          ))}
        </div>
        <div className={styles.center}>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
            <MessageCircle size={18} /> Ask about family portraits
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
          <p className={styles.lead}>Rated 4.9 out of 5 on Google</p>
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
 
      {/* ---------- Newborn photoshoot guide (text for parents and for Google) ---------- */}
      <section className={styles.section}>
        <div className={styles.center}>
          <span className={styles.eyebrow}>A guide for Dubai parents</span>
          <h2 className={styles.h2}>Your newborn photoshoot in Dubai, step by step</h2>
          <p className={styles.lead}>
            Everything new parents ask us before a newborn photography session: the best age, when to book, studio or
            home, what to bring and how we keep your baby safe.
          </p>
        </div>
        <div className={styles.nbGuide}>
          <div>
            <h3>The best age for newborn photos</h3>
            <p>
              The ideal time for a newborn photoshoot is <strong>within the first 5 to 14 days</strong> after birth. Babies
              sleep deeply, stay curled up as they were in the womb and settle easily into gentle poses. After about three
              weeks they are more awake and stretch out more, so the classic sleepy poses become harder. Missed the first
              two weeks? Older babies still make beautiful photos, with more awake expressions and family portraits.
            </p>
          </div>
          <div>
            <h3>When to book your newborn photographer</h3>
            <p>
              <strong>Book during pregnancy</strong>, ideally in the third trimester. Share your due date on WhatsApp and we
              keep a place for you. Babies do not always arrive on time, so early booking keeps the first two weeks free for
              your session.
            </p>
          </div>
          <div>
            <h3>Studio or home newborn session?</h3>
            <p>
              <strong>Our newborn studio in Al Qusais, Dubai</strong> is kept warm and calm, with themes, wraps, props and
              outfits ready, and it is only minutes from Sharjah. <strong>A home session</strong> means mum and baby stay
              comfortable in their own space: we bring lighting, props and wraps anywhere in Dubai, Sharjah, Ajman,
              Abu Dhabi and the rest of the UAE. Read more about{' '}
              <Link href="/blog/at-home-newborn-photography-dubai">at-home newborn photography in Dubai</Link>.
            </p>
          </div>
          <div>
            <h3>How a newborn session goes</h3>
            <p>
              We start with a warm room and soft music. Feeding and settling always come first, and we pause whenever your
              baby needs a feed, a cuddle or a nappy change. Our photographers are trained in safe newborn handling and
              never force a pose. We move through your chosen setups one by one, then invite parents and siblings in for
              family portraits while the baby is most settled.
            </p>
          </div>
          <div>
            <h3>What to bring</h3>
            <p>
              Enough milk or formula for two or three feeds, nappies, wipes and a pacifier if your baby uses one. For family
              photos, choose simple, solid colours such as cream, white, beige or soft pastels. Bring any special item you
              want in the photos, such as a name sign or a hospital bracelet. Use our{' '}
              <Link href="/blog/newborn-photoshoot-checklist-dubai">newborn photoshoot checklist</Link> to prepare.
            </p>
          </div>
          <div>
            <h3>Safety comes first</h3>
            <p>
              Every pose is handled by a photographer trained in newborn safety, the studio is warm and clean, and a parent
              or our team keeps a hand close at all times. Some poses you see online are made by combining two photos so the
              baby is always supported. Read our{' '}
              <Link href="/blog/newborn-photography-safety-guide-uae">newborn photography safety guide</Link>.
            </p>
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
 
