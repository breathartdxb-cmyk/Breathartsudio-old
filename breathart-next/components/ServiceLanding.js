import Link from 'next/link';
import Image from 'next/image';
import home from '../app/(home)/home.module.css';
import s from './serviceLanding.module.css';
import GiftCards from './GiftCards';
import HeroSlider from './HeroSlider';
import CoupleFilm from './CoupleFilm';

const wa = (msg) => `https://wa.me/971526400679?text=${encodeURIComponent(msg)}`;

const reviews = [
  {
    text: 'Great service and professional staff! Prajith and Gladson were great with the baby and calmed her down to settle for the photoshoot. I would highly recommend them!',
    author: 'Arsalan A.',
  },
  { text: 'Did a newborn photoshoot, mobile service. What an amazing and highly professional team…', author: 'Anisah A.' },
  {
    text: 'Best experience with the team. Prajith & Gladson were very patient and co-operative. We highly recommend them. Thank you team.',
    author: 'Neha J.',
  },
];

const steps = [
  { title: 'Message us', text: 'Share the type of shoot, date and location on WhatsApp or by phone.' },
  { title: 'Get your quote', text: 'We recommend the right package and confirm the price — no surprises.' },
  { title: 'Shoot day', text: 'A dedicated BreathART team arrives prepared, on time.' },
  { title: 'On-time delivery', text: 'Hand-edited photos and films delivered on the agreed date.' },
];

const allServices = [
  { label: 'Newborn & Maternity', href: '/newborn-photography-dubai' },
  { label: 'Maternity & Cake Smash', href: '/services/family-couple' },
  { label: 'Wedding', href: '/services/wedding' },
  { label: 'Corporate & Events', href: '/services/corporate' },
  { label: 'Events', href: '/services/events' },
  { label: 'Videography', href: '/services/videography' },
  { label: 'Real Estate & Commercial', href: '/services/real-estate' },
  { label: 'Event Management', href: '/services/events-by-breathart' },
  { label: 'Gifts & Vouchers', href: '/services/gifts' },
];


// Wedding landing extras: price chip in the hero, packages cards, shorter gallery, phone contact bar.
const WL_CSS = `
.wl-chip{flex-basis:100%;margin:0 0 .4rem;color:#fff;font-size:15px;letter-spacing:.04em;text-shadow:0 1px 10px rgba(0,0,0,.45)}
.wl-chip b{color:#e7c79f;font-weight:600}
.wl-chip i{font-style:normal;color:#f3c35b}
.wl-pk{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.wl-card{position:relative;display:flex;flex-direction:column;background:#fff;border:1px solid #e8dccf;padding:34px 28px 28px;box-shadow:0 24px 50px -40px rgba(43,36,32,.55)}
.wl-mid{background:#1d1714;color:#ece4dc;border-color:#1d1714}
.wl-pk-name{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#a27f5c;font-weight:600}
.wl-mid .wl-pk-name{color:#c9a27a}
.wl-pk-price{display:block;font-family:var(--font-playfair),Georgia,serif;font-weight:400;font-size:2.6rem;margin:.5rem 0 1.1rem;line-height:1}
.wl-card ul{list-style:none;margin:0 0 1.6rem;padding:0;display:grid;gap:.6rem;flex:1;align-content:start}
.wl-card li{padding-left:1.5rem;position:relative;line-height:1.45;font-size:.97rem}
.wl-card li:before{content:'✓';position:absolute;left:0;color:#c9a27a;font-weight:700}
.wl-pk-btn{display:block;text-align:center;background:#c9a27a;color:#1d1714;padding:14px 18px;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;text-decoration:none}
.wl-card:not(.wl-mid) .wl-pk-btn{background:#1d1714;color:#fff}
.wl-more-cb{position:absolute;opacity:0;pointer-events:none}
.wl-gal figure:nth-child(n+25){display:none}
.wl-more-cb:checked + .wl-gal figure{display:block}
.wl-more-btn{display:table;margin:2rem auto 0;border:1.5px solid #2b2420;color:#2b2420;padding:13px 30px;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;cursor:pointer}
.wl-more-cb:checked ~ .wl-more-btn{display:none}
.wl-pk-label{display:block;font-family:var(--font-playfair),Georgia,serif;font-size:1.9rem;margin-top:.3rem}
.wl-notes{max-width:1180px;margin:22px auto 0;padding:18px 24px;list-style:none;background:#f6efe8;border:1px solid #eadfd3;display:grid;gap:8px;font-size:.95rem;color:#5a4e46}
.wl-notes li:before{content:'✦';color:#c9a27a;margin-right:10px}
.wl-pay{max-width:1180px;margin:22px auto 0;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 14px;padding:12px 20px;border:1px dashed #d9c3ad;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#5a4e46;font-weight:600}
.wl-pay img{height:48px;width:auto;margin:-6px -4px}
.wl-rate{max-width:1180px;margin:22px auto 0;display:flex;align-items:center;gap:22px;flex-wrap:wrap;background:#1d1714;color:#ece4dc;padding:22px 28px}
.wl-rate > strong{font-family:var(--font-playfair),Georgia,serif;font-weight:400;font-size:3.2rem;line-height:1;color:#fff}
.wl-rate p{margin:4px 0 0;font-size:14px;letter-spacing:.12em;text-transform:uppercase}
.wl-stars{color:#f3c35b;font-size:20px;letter-spacing:3px}
.wl-rate a{margin-left:auto;color:#c9a27a;font-weight:600;text-decoration:none;letter-spacing:.06em}
.wl-film{background:#1d1714;padding:clamp(3.5rem,7vw,6rem) clamp(1rem,3vw,2.5rem)}
.wl-film h2,.wl-film p{color:#ece4dc}
.cf-wrap{position:relative;max-width:1180px;margin:0 auto;aspect-ratio:16/9;background:#000;overflow:hidden;box-shadow:0 40px 80px -40px rgba(0,0,0,.8)}
.cf-wrap video{width:100%;height:100%;object-fit:cover;display:block}
.cf-sound{position:absolute;left:18px;bottom:18px;border:0;border-radius:999px;padding:10px 16px;background:rgba(255,255,255,.9);color:#1d1714;font-weight:600;font-size:14px;cursor:pointer}
.wl-film-cta{text-align:center;margin-top:2rem}
.wl-locs{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:1180px;margin:0 auto 2.2rem}
.wl-loc{position:relative;margin:0;aspect-ratio:4/5;overflow:hidden;background:#e4d7c8}
.wl-loc img{transition:transform .9s ease}
.wl-loc:hover img{transform:scale(1.05)}
.wl-loc figcaption{position:absolute;left:0;right:0;bottom:0;padding:48px 18px 16px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.72));color:#fff}
.wl-loc strong{display:block;font-family:var(--font-playfair),Georgia,serif;font-weight:400;font-size:1.35rem}
.wl-loc span{display:block;font-size:.85rem;opacity:.9;margin-top:2px}

@media(max-width:900px){.wl-pk{grid-template-columns:1fr;max-width:520px}}
@media(max-width:640px){
 .wl-chip{text-align:center;font-size:13.5px}
 .wl-locs{grid-template-columns:repeat(2,1fr);gap:8px}
 .wl-loc strong{font-size:1.05rem}
 .wl-loc span{display:none}
 .wl-rate{gap:14px;padding:18px}
 .wl-rate a{margin-left:0;flex-basis:100%}
 .cf-sound{left:10px;bottom:10px;font-size:12.5px;padding:8px 12px}
 .wl-gal figure:nth-child(n+13){display:none}
}
`;

export default function ServiceLanding({ data }) {
  const d = data;
  const msg = d.waMessage;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  // Portfolio gallery: on pages with the sliding hero (wedding) it sits right after the offerings.
  const gallerySection = (
      <section id="work" className={`${home.section} ${home.tinted}`}>
          <div className={home.sectionHead}>
            <p className={home.eyebrow}>Portfolio</p>
            <h2 className={home.h2}>{d.galleryTitle || 'Selected work'}</h2>
          </div>
          {d.galleryGroups && (
            <>
              <nav className={s.galNav} aria-label="Gallery categories">
                {d.galleryGroups.map((grp) => (
                  <a key={grp.id} href={`#${grp.id}`}>
                    {grp.title} <span>{grp.items.length}</span>
                  </a>
                ))}
              </nav>
              {d.galleryGroups.map((grp) => (
                <div key={grp.id} id={grp.id} className={s.galGroup}>
                  <div className={s.galGroupHead}>
                    <h3>{grp.title}</h3>
                    {grp.text && <p>{grp.text}</p>}
                  </div>
                  <div className={`${s.gallery} ${s.galleryTall}`}>
                    {grp.items.map((g) => (
                      <figure key={g.src} className={`${s.galleryItem}${g.wide ? ` ${s.galleryWide}` : ''}`}>
                        <Image src={g.src} alt={g.alt} fill sizes={g.wide ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 50vw, 25vw'} style={{ objectFit: 'cover', objectPosition: g.pos || 'center 30%' }} />
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
          {!d.galleryGroups && d.heroSlides && <input type="checkbox" id="wl-more" className="wl-more-cb" aria-hidden="true" tabIndex={-1} />}
          {!d.galleryGroups && <div className={`${s.gallery}${d.heroSlides ? ' wl-gal' : ''}`}>
            {d.gallery.map((g) => (
              <figure key={g.src} className={s.galleryItem} style={d.galleryRatio ? { aspectRatio: d.galleryRatio } : undefined}>
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 50vw, 25vw" style={{ objectFit: d.galleryFit || 'cover' }} />
              </figure>
            ))}
          </div>}
          {!d.galleryGroups && d.heroSlides && (
            <label htmlFor="wl-more" className="wl-more-btn">
              See all {d.gallery.length} photos
            </label>
          )}
        </section>
  );

  // Wedding: packages near the top, so visitors from ads see prices quickly.
  const pk = d.heroSlides && d.guide?.packages;
  const packagesSection = pk && (
    <section id="packages" className={home.section}>
      <div className={home.sectionHead}>
        <p className={home.eyebrow}>Couple &amp; pre-wedding packages</p>
        <h2 className={home.h2}>Simple prices, beautiful photos</h2>
        <p className={home.lead}>All packages include a BreathART photographer, location guidance and hand-edited photos. Weddings and nikah are quoted separately.</p>
      </div>
      <div className="wl-pk">
        {pk.map((p, i) => (
          <div key={p.name} className={`wl-card${i === 1 ? ' wl-mid' : ''}`}>
            <span className="wl-pk-name">{p.name}</span>
            {p.label && <span className="wl-pk-label">{p.label}</span>}
            <strong className="wl-pk-price">{p.price}</strong>
            <ul>
              {p.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <a href={wa(`Hi BreathART! I'd like to book the ${p.label || p.name} couple shoot package (${p.price}).`)} target="_blank" rel="noopener noreferrer" className="wl-pk-btn">
              Book on WhatsApp
            </a>
          </div>
        ))}
      </div>
      {d.guide.packageNotes && (
        <ul className="wl-notes">
          {d.guide.packageNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}
      <div className="wl-pay">
        <span>We accept</span>
        <Image src="/assets/logo/tabby-logo.svg" alt="Tabby" width={84} height={48} />
        <Image src="/assets/logo/tamara-logo.webp" alt="Tamara" width={84} height={48} />
        <span>Pay later in instalments</span>
      </div>
      <div className="wl-rate">
        <strong>4.9</strong>
        <div>
          <span className="wl-stars" aria-hidden="true">★★★★★</span>
          <p>Rated 4.9 on Google</p>
        </div>
        <a href="https://www.google.com/maps/search/?api=1&query=BreathART+Photography+Studio+Al+Qusais+Dubai" target="_blank" rel="noopener noreferrer">
          Read our Google reviews →
        </a>
      </div>
    </section>
  );

  // Wedding: couple showreel right after the intro.
  const filmSection = d.film && (
    <section className="wl-film" aria-label="Couple film">
      <div className={home.sectionHead}>
        <p className={home.eyebrow}>Watch</p>
        <h2 className={home.h2}>{d.film.title}</h2>
      </div>
      <CoupleFilm src={d.film.src} srcMobile={d.film.srcMobile} poster={d.film.poster} label={d.film.title} />
      <div className="wl-film-cta">
        <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className={home.btnGold}>
          Book your couple shoot
        </a>
      </div>
    </section>
  );

  return (
    <main className={home.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {d.heroSlides && <style dangerouslySetInnerHTML={{ __html: WL_CSS }} />}

      {/* Hero */}
      {d.heroSlides ? (
        <HeroSlider
          slides={d.heroSlides}
          ctas={
            <>
              {d.priceFrom && (
                <p className="wl-chip">
                  Couple shoots from <b>AED {d.priceFrom}</b> <span aria-hidden="true">·</span> <i aria-hidden="true">★</i> Rated 4.9 on Google
                </p>
              )}
              <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className="hs-gold">
                Book on WhatsApp
              </a>
              <a href={d.guide?.packages ? '#packages' : '#work'} className="hs-out">
                {d.guide?.packages ? 'See packages' : 'View our work'}
              </a>
            </>
          }
          trust={
            <>
              <li>
                <b>★★★★★</b> Rated 4.9 on Google
              </li>
              <li>Dubai &amp; Abu Dhabi</li>
              {d.priceFrom ? <li>From <b>AED {d.priceFrom}</b></li> : <li>Custom quotes</li>}
              <li>On-time delivery</li>
            </>
          }
          intro={{ eyebrow: d.introEyebrow, title: d.introTitle, lead: d.lead }}
        />
      ) : (
      <section className={s.hero}>
        <Image src={d.hero.src} alt={d.hero.alt} fill priority sizes="100vw" quality={90} className={d.heroMobile ? s.heroDesk : undefined} style={{ objectFit: 'cover', objectPosition: d.hero.pos || 'center' }} />
        {d.heroMobile && (
          <Image src={d.heroMobile.src} alt={d.heroMobile.alt} fill priority sizes="100vw" quality={90} className={s.heroMob} style={{ objectFit: 'cover', objectPosition: d.heroMobile.pos || 'center' }} />
        )}
        <div className={s.overlay} />
        <div className={s.heroContent}>
          <p className={home.heroEyebrow}>{d.eyebrow}</p>
          <h1 className={s.title}>{d.h1}</h1>
          <p className={s.lead}>{d.lead}</p>
          <div className={s.ctas}>
            <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className={home.btnGold}>
              {d.ctaLabel || 'Get a quote on WhatsApp'}
            </a>
            <a href="tel:+971526400679" className={home.btnGlass}>
              Call +971 52 640 0679
            </a>
          </div>
          <ul className={s.trust}>
            <li>
              <span className={home.stars}>★★★★★</span> 4.9 on Google
            </li>
            <li>Dubai &amp; Abu Dhabi</li>
            {d.priceFrom ? <li>From AED {d.priceFrom}</li> : <li>Custom quotes</li>}
            <li>On-time delivery</li>
          </ul>
        </div>
      </section>
)}

      {filmSection}

      {/* Offerings */}
      <section className={home.section}>
        <div className={home.sectionHead}>
          <p className={home.eyebrow}>{d.offerEyebrow || 'What we cover'}</p>
          <h2 className={home.h2}>{d.offerTitle}</h2>
          {d.offerLead && <p className={home.lead}>{d.offerLead}</p>}
        </div>
        <div className={s.offerGrid}>
          {d.offerings.map((o, i) => (
            <div key={o.title} className={s.offer}>
              <span className={home.reasonNum}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Wedding: packages, then gallery, right after the offerings */}
      {packagesSection}
      {d.heroSlides && gallerySection}

      {d.guide && (
        <section id={d.guide.id} className={`${home.section} ${home.tinted}`}>
          <div className={home.sectionHead}>
            <p className={home.eyebrow}>{d.guide.eyebrow}</p>
            <h2 className={home.h2}>{d.guide.title}</h2>
            {d.guide.lead && <p className={home.lead}>{d.guide.lead}</p>}
          </div>
          {d.guide.locations && (
            <>
              <h3 className={s.guideSub}>Best locations in Dubai</h3>
              <div className="wl-locs">
                {d.guide.locations.map((l) => (
                  <figure key={l.name} className="wl-loc">
                    <Image src={l.src} alt={`Couple photoshoot at ${l.name}, Dubai, by BreathART`} fill sizes="(max-width: 640px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
                    <figcaption>
                      <strong>{l.name}</strong>
                      <span>{l.note}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
          <div className={`${s.offerGrid} ${s.guideGrid} ${d.guide.blocks.length === 2 && !d.guide.locations ? s.guideTwo : ''}`} style={d.guide.locations ? { gridTemplateColumns: '1fr', maxWidth: 760, margin: '0 auto' } : undefined}>
            {d.guide.blocks.filter((b) => !(d.guide.locations && /locations/i.test(b.title))).map((b) => (
              <div key={b.title} className={s.offer}>
                <h3>{b.title}</h3>
                <ul className={s.guideList}>
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {d.guide.packages && !pk && (
            <>
              <h3 className={s.guideSub}>Packages</h3>
              <div className={`${s.offerGrid} ${s.guideGrid}`}>
                {d.guide.packages.map((pk) => (
                  <div key={pk.name} className={s.offer}>
                    <span className={home.reasonNum}>{pk.name}</span>
                    <h3>{pk.price}</h3>
                    <ul className={s.guideList}>
                      {pk.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}
          <div className={home.ctaRow} style={{ justifyContent: 'center', marginTop: '2rem' }}>
            <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className={home.btnGold}>
              {d.guide.cta || 'Book a couple shoot'}
            </a>
            {d.guide.more && (
              <Link href={d.guide.more.href} className={home.linkDark}>
                {d.guide.more.label} →
              </Link>
            )}
          </div>
        </section>
      )}

      {d.guide2 && (
        <section id={d.guide2.id} className={home.section}>
          <div className={home.sectionHead}>
            <p className={home.eyebrow}>{d.guide2.eyebrow}</p>
            <h2 className={home.h2}>{d.guide2.title}</h2>
            {d.guide2.lead && <p className={home.lead}>{d.guide2.lead}</p>}
          </div>
          <div className={`${s.offerGrid} ${s.guideGrid}`}>
            {d.guide2.blocks.map((b) => (
              <div key={b.title} className={s.offer}>
                <h3>{b.title}</h3>
                <ul className={s.guideList}>
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className={home.ctaRow} style={{ justifyContent: 'center', marginTop: '2rem' }}>
            <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className={home.btnGold}>
              {d.guide2.cta || 'Get a quote'}
            </a>
            {d.guide2.more && (
              <Link href={d.guide2.more.href} className={home.linkDark}>
                {d.guide2.more.label} →
              </Link>
            )}
          </div>
        </section>
      )}

      {d.giftCards && <GiftCards cards={d.giftCards} />}

      {/* Feature */}
      <section className={`${home.feature} ${home.featureDark}`}>
        <div className={home.featureInner}>
          <div className={home.featureMedia}>
            <div className={home.featureMain}>
              <Image src={d.feature.main.src} alt={d.feature.main.alt} fill sizes="(max-width: 900px) 100vw, 34vw" style={{ objectFit: 'cover' }} />
            </div>
            <div className={home.featureSide}>
              {d.feature.side.map((x) => (
                <div key={x.src} className={home.featureSideImg}>
                  <Image src={x.src} alt={x.alt} fill sizes="(max-width: 900px) 50vw, 16vw" style={{ objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className={home.featureNum}>
              <span>★</span> Why BreathART
            </p>
            <h2 className={home.featureTitle}>{d.feature.title}</h2>
            <p className={home.featureLead}>{d.feature.text}</p>
            <ul className={home.points}>
              {d.feature.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className={home.ctaRow}>
              <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className={home.btnGold}>
                Check availability
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {!d.heroSlides && gallerySection}

      {/* Packages / pricing */}
      <section className={home.section}>
        <div className={s.priceBand}>
          <div>
            <p className={home.eyebrow}>Packages</p>
            <h2 className={home.h2}>{d.priceTitle}</h2>
            <p className={home.lead} style={{ margin: 0 }}>
              {d.priceText}
            </p>
          </div>
          <div className={s.priceActions}>
            <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className={home.btnPrimary}>
              Get my quote
            </a>
            <Link href="/offers" className={home.linkDark}>
              See all packages →
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={`${home.section} ${home.tinted}`}>
        <div className={home.sectionHead}>
          <p className={home.eyebrow}>How it works</p>
          <h2 className={home.h2}>Simple from start to finish</h2>
        </div>
        <div className={home.reasons}>
          {steps.map((x, i) => (
            <div key={x.title} className={home.reason}>
              <span className={home.reasonNum}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </section>

      {!d.hideReviews && !pk && (
        <>
      {/* Reviews */}
      <section className={home.section}>
        <div className={home.sectionHead}>
          <p className={home.eyebrow}>Kind words</p>
          <h2 className={home.h2}>Rated 4.9 on Google</h2>
        </div>
        <div className={home.reviewGrid}>
          {reviews.map((r) => (
            <blockquote key={r.author} className={home.review}>
              <span className={home.quoteMark}>“</span>
              <p>{r.text}</p>
              <footer>
                <strong>{r.author}</strong> · Google review
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
        </>
      )}

      {/* FAQ */}
      <section className={`${home.section} ${home.tinted}`}>
        <div className={home.sectionHead}>
          <p className={home.eyebrow}>FAQ</p>
          <h2 className={home.h2}>{d.faqTitle || 'Questions we get asked'}</h2>
        </div>
        <div className={s.faqs}>
          {d.faqs.map((f) => (
            <details key={f.q} className={s.faq}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className={home.section} style={{ paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
        <p className={home.eyebrow} style={{ textAlign: 'center' }}>
          Explore more services
        </p>
        <nav className={s.related} aria-label="Other services">
          {allServices
            .filter((x) => x.href !== d.path)
            .map((x) => (
              <Link key={x.href} href={x.href}>
                {x.label}
              </Link>
            ))}
        </nav>
      </section>

      {/* CTA */}
      <section className={home.cta}>
        <div className={home.ctaInner}>
          <p className={home.heroEyebrow}>{d.label}</p>
          <h2>{d.ctaTitle || 'Let’s plan your shoot'}</h2>
          <p>Message us with your date and requirements — we’ll reply with availability and the right package.</p>
          <div className={home.ctaRow} style={{ justifyContent: 'center' }}>
            <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className={home.btnGold}>
              Chat on WhatsApp
            </a>
            <a href="tel:+971526400679" className={home.btnGlass}>
              Call now
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
