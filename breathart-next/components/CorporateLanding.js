/* eslint-disable @next/next/no-img-element */
import AutoplayVideo from '@/components/corporate/AutoplayVideo';
import QuoteForm from '@/components/corporate/QuoteForm';

const A = '/assets/corporate-events/';
const WA = 'https://wa.me/971526400679?text=' + encodeURIComponent("Hi BreathART! I'd like a quote for corporate / event photography.");
const TEL = 'tel:+971526400679';

const services = [
  { img: 'headshot-bw.webp', pos: 'center 25%', alt: 'Executive headshot', t: 'Executive headshots', d: 'Polished portraits for LinkedIn, websites, press and company profiles.' },
  { img: 'team-meeting.webp', alt: 'Team at a meeting', t: 'Team & office photos', d: 'Consistent team headshots, group portraits and workplace culture.' },
  { img: 'dell-forum.webp', alt: 'Dell Technologies Forum filmed by BreathART', t: 'Conferences & exhibitions', d: 'Speakers, panels, stands, audience and networking — every key moment.' },
  { img: 'yda-launch.webp', alt: 'YDA launch filmed by BreathART', t: 'Launches & award nights', d: 'Product launches, award ceremonies, gala dinners and brand activations.' },
  { img: 'inauguration.webp', pos: 'center 40%', alt: 'Office inauguration filmed by BreathART', t: 'Inaugurations & celebrations', d: 'Office openings, ceremonies, annual parties and year-end celebrations.' },
  { img: 'poster-ai-everything.webp', alt: 'AI Everything Abu Dhabi filmed by BreathART', t: 'Corporate films & reels', d: 'Event highlight films, company profiles, interviews and social reels.' },
];

const steps = [
  ['Brief', 'People, event, deliverables, brand style and deadline.'],
  ['Clear quote', 'A fixed price and delivery date before we start.'],
  ['Shoot day', 'At your office, venue or our Al Qusais studio.'],
  ['Edit & deliver', 'Photos, films and reels on the agreed date, express on request.'],
];

const faqs = [
  ['Can you photograph at our office?', 'Yes. We bring a mobile studio with professional lighting and backdrops to your office anywhere in the UAE.'],
  ['Do you cover conferences, exhibitions and launches?', 'Yes — conferences, exhibitions, product launches, award nights, gala dinners, inaugurations and company celebrations, in photo and film.'],
  ['Can we get reels for social media?', 'Yes. We edit vertical reels for Instagram, LinkedIn and TikTok from the same shoot.'],
  ['How quickly do we receive the photos?', 'We agree a delivery date before the shoot and deliver on time. Express delivery is available on request.'],
  ['Do you work with companies in Abu Dhabi?', 'Yes, we work with companies across Dubai, Abu Dhabi and the wider UAE.'],
  ['How much does corporate photography cost in Dubai?', 'It depends on the number of people, hours on site and whether you need video. Send us the date, venue and what you need on WhatsApp and we reply with a clear, fixed quote before you book.'],
  ['Can you do headshots for our whole team in one day?', 'Yes. We set up a mobile studio at your office and photograph each person in a few minutes, with the same lighting and background so the whole team looks consistent on your website and LinkedIn.'],
  ['How much do corporate headshots cost in Dubai?', 'It depends on the number of people and whether we shoot at your office or our Al Qusais studio. Tell us your team size and date on WhatsApp and we reply with a fixed price per person or per day.'],
  ['What should employees wear for corporate headshots?', 'Solid colours work best: avoid small checks, thin stripes and big logos. Bring a blazer or jacket even if your office is casual, and avoid colours that match the backdrop.'],
  ['Are the headshots retouched?', 'Yes. Every selected headshot gets light professional retouching: even skin tone, stray hairs and marks removed, while keeping each person looking natural.'],
  ['Can executives come to your studio for headshots?', 'Yes. Executives and individual professionals can book a private headshot session at our studio in Al Qusais, Dubai, close to Sharjah.'],
  ['Do you provide both photography and videography for events?', 'Yes. One BreathART team can cover event photography, a highlight film and vertical reels from the same booking, with one brief and one point of contact.'],
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

const css = `
.ce{background:#14110F;color:#F4EEE8;font-family:var(--font-inter),Inter,sans-serif}
.ce *{box-sizing:border-box}
.ce-w{max-width:1280px;margin:0 auto;padding-left:40px;padding-right:40px}
.ce-serif{font-family:var(--font-playfair),'Playfair Display',serif;font-weight:500}
.ce-it{font-style:italic;color:#D8B58F}
.ce-eye{font-size:12px;letter-spacing:4px;color:#D8B58F;text-transform:uppercase}
.ce-muted{color:#B9ADA3}
.ce-btn{display:inline-block;padding:18px 30px;background:#D8B58F;color:#14110F;font-size:13px;font-weight:600;letter-spacing:2px;text-decoration:none;text-align:center}
.ce-btn:hover{background:#E6C9A6;color:#14110F}
.ce-btn2{display:inline-block;padding:18px 30px;border:1px solid #8C7B6E;color:#F4EEE8;font-size:13px;letter-spacing:2px;text-decoration:none;text-align:center}
.ce-btn2:hover{border-color:#D8B58F;color:#D8B58F}
.ce-hero{position:relative;min-height:760px;display:flex;align-items:flex-end;overflow:hidden}
.ce-hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ce-hero-in{position:relative;width:100%;padding-top:200px;padding-bottom:64px;background:linear-gradient(0deg,rgba(20,17,15,.96) 35%,rgba(20,17,15,0))}
.ce-h1{margin:0;font-size:84px;line-height:.98;max-width:980px}
.ce-h2{margin:0;font-size:56px;line-height:1.04}
.ce-row{display:flex;flex-wrap:wrap;gap:14px;align-items:center}
.ce-strip{display:flex;flex-wrap:wrap;align-items:center;gap:16px 40px;padding-top:34px;padding-bottom:34px;border-bottom:1px solid #2E2621}
.ce-strip-names{display:flex;flex-wrap:wrap;gap:12px 34px;font-size:20px;color:#CFC3B8}
.ce-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-bottom:1px solid #2E2621}
.ce-stats div{padding:32px 0;display:flex;flex-direction:column;gap:4px}
.ce-stat{font-size:40px;color:#D8B58F}
.ce-lbl{font-size:12px;letter-spacing:1.5px;color:#A89B90}
.ce-sec{padding-top:120px;padding-bottom:120px}
.ce-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:48px}
.ce-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.ce-seo{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:56px;border-top:1px solid #2E2621;padding-top:80px}
.ce-seo-txt{font-size:16px;line-height:1.75;color:#CFC3B8}
.ce-seo-txt p{margin:0 0 18px}
.ce-seo-txt h3{font-family:var(--font-playfair),'Playfair Display',serif;font-weight:500;font-size:24px;color:#F4EEE8;margin:28px 0 10px}
.ce-seo-txt a{color:#D8B58F;text-decoration:underline}
@media (max-width:900px){.ce-seo{grid-template-columns:1fr;gap:24px;padding-top:56px}}
.ce-card img{width:100%;height:300px;object-fit:cover;display:block}
.ce-card h3{margin:14px 0 6px;font-size:20px;font-weight:500}
.ce-card p{margin:0;font-size:15px;line-height:1.6;color:#B9ADA3}
.ce-num{display:block;margin-top:14px;font-size:18px;color:#D8B58F}
.ce-light{background:#FAF7F4;color:#1F1A17}
.ce-split{display:flex;flex-wrap:wrap;gap:64px;align-items:center}
.ce-split>.a{flex:1 1 360px;display:flex;flex-direction:column;gap:18px}
.ce-split>.b{flex:1.4 1 520px}
.ce-video{width:100%;aspect-ratio:16/9;background:#000;display:block}
.ce-ticks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 24px;font-size:14px}
.ce-phone{flex:0 0 340px;margin:0 auto;padding:14px;background:#2A221E;border-radius:44px;border:1px solid #3A2F29}
.ce-phone video{width:100%;aspect-ratio:9/16;border-radius:32px;background:#000;display:block}
.ce-g4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.ce-g4 img{width:100%;height:280px;object-fit:cover;display:block}
.ce-g4 .big{grid-column:span 2;grid-row:span 2;height:572px}
.ce-g3img{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:40px}
.ce-g3img img{width:100%;height:260px;object-fit:cover;display:block}
.ce-hs img{height:380px}
.ce-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:40px}
.ce-steps h3{margin:10px 0 6px;font-size:18px;font-weight:500}
.ce-steps p{margin:0;font-size:14px;line-height:1.6;color:#B9ADA3}
.ce-quote{background:#8A6053}
.ce-faq{max-width:900px;margin:0 auto}
.ce-faq details{border-bottom:1px solid #2E2621;padding:22px 0}
.ce-faq summary{cursor:pointer;font-size:18px;font-weight:500;list-style:none}
.ce-faq summary::-webkit-details-marker{display:none}
.ce-faq p{margin:10px 0 0;font-size:15px;line-height:1.6;color:#B9ADA3}
.ce-foot{background:#0E0C0B;border-top:1px solid #2E2621}
.ce-foot-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:32px;padding-bottom:56px;border-bottom:1px solid #2E2621}
.ce-foot-cols{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:40px;padding:56px 0}
.ce-foot-cols>div{display:flex;flex-direction:column;gap:12px;font-size:14px;color:#B9ADA3}
.ce-foot-cols a{color:#D8B58F;text-decoration:none}
.ce-k{font-size:11px;letter-spacing:3px;color:#8E8177}
.ce-bar{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding:24px 0 40px;border-top:1px solid #2E2621;font-size:12px;letter-spacing:1.5px;color:#8E8177}
.ce-brand{display:flex;align-items:center;gap:14px}
.ce-brand-txt{position:relative;display:inline-block;height:34px;min-width:150px}
.ce-brand-txt span{position:absolute;left:0;top:0;font-size:26px;line-height:34px;color:#F4EEE8;white-space:nowrap}
.ce-brand-txt .en{font-weight:600;letter-spacing:.5px;animation:ceEn 6s ease-in-out infinite}
.ce-brand-txt .ar{font-weight:600;opacity:0;animation:ceAr 6s ease-in-out infinite}
@keyframes ceEn{0%,42%{opacity:1;transform:translateY(0)}50%,92%{opacity:0;transform:translateY(-8px)}100%{opacity:1;transform:translateY(0)}}
@keyframes ceAr{0%,42%{opacity:0;transform:translateY(8px)}50%,92%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(8px)}}
@media (prefers-reduced-motion:reduce){.ce-brand-txt .en,.ce-brand-txt .ar{animation:none}.ce-brand-txt .ar{display:none}}
@media (max-width:900px){
.ce-w{padding-left:20px;padding-right:20px}
.ce-hero{min-height:680px}
.ce-hero-in{padding-top:140px;padding-bottom:32px}
.ce-h1{font-size:44px;line-height:1}
.ce-h2{font-size:36px}
.ce-row a{width:100%}
.ce-strip-names{font-size:17px;gap:6px 18px}
.ce-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
.ce-stat{font-size:28px}
.ce-sec{padding-top:64px;padding-bottom:64px}
.ce-head{margin-bottom:28px}
.ce-grid3{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 12px}
.ce-card img{height:190px}
.ce-card h3{font-size:15px;margin-top:8px}
.ce-card p{font-size:12px}
.ce-num{display:none}
.ce-split{gap:24px}
.ce-split>.b{flex-basis:100%}
.ce-ticks{grid-template-columns:1fr}
.ce-phone{flex-basis:260px;padding:10px;border-radius:36px}
.ce-g4{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.ce-g4 img{height:160px}
.ce-g4 .big{height:220px;grid-row:auto}
.ce-hs img{height:210px}
.ce-g3img{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:20px}
.ce-g3img img{height:150px}
.ce-g3img img:first-child{grid-column:span 2;height:200px}
.ce-steps{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 20px}
.ce-faq summary{font-size:16px}
.ce-foot-cols{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}
}
`;

export default function CorporateLanding() {
  return (
    <main className="ce">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="ce-hero">
        <AutoplayVideo src={`${A}hero.mp4`} poster={`${A}poster-ai-everything.webp`} />
        <div className="ce-hero-in">
          <div className="ce-w" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <span className="ce-eye">Corporate &amp; events · Dubai &amp; Abu Dhabi</span>
            <h1 className="ce-serif ce-h1">Corporate Photography &amp; Headshots <span className="ce-it">in Dubai</span></h1>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: '#E2D8CF', maxWidth: 660 }}>Corporate headshots, team photos, office and brand images, plus conferences, launches and company events: photo, film and social reels by one BreathART team, briefed once and delivered on the date we agree.</p>
            <div className="ce-row" style={{ paddingTop: 6 }}>
              <a className="ce-btn" href={WA} target="_blank" rel="noopener noreferrer">GET A QUOTE ON WHATSAPP</a>
              <a className="ce-btn2" href={TEL}>CALL +971 52 640 0679</a>
              <span style={{ fontSize: 13, color: '#CFC3B8' }}>★★★★★ Rated 4.9 on Google</span>
            </div>
          </div>
        </div>
      </section>

      <div className="ce-w ce-stats">
        <div><span className="ce-serif ce-stat">4.9★</span><span className="ce-lbl">RATED ON GOOGLE</span></div>
        <div><span className="ce-serif ce-stat">12+</span><span className="ce-lbl">YEARS OF EXPERIENCE</span></div>
        <div><span className="ce-serif ce-stat">Photo · Film · Reels</span><span className="ce-lbl">ONE TEAM, ONE BRIEF</span></div>
        <div><span className="ce-serif ce-stat">UAE-wide</span><span className="ce-lbl">DUBAI · ABU DHABI · SHARJAH</span></div>
      </div>

      <section id="services" className="ce-w ce-sec">
        <div className="ce-head">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span className="ce-eye">What we cover</span>
            <h2 className="ce-serif ce-h2">Your people, your events, <span style={{ fontStyle: 'italic' }}>your brand.</span></h2>
          </div>
          <p className="ce-muted" style={{ margin: 0, fontSize: 16, lineHeight: 1.6, maxWidth: 420 }}>One studio for headshots, company events and corporate film — across Dubai, Abu Dhabi and the wider UAE.</p>
        </div>
        <div className="ce-grid3">
          {services.map((s, i) => (
            <div className="ce-card" key={s.t}>
              <img src={A + s.img} alt={s.alt} loading="lazy" style={s.pos ? { objectPosition: s.pos } : undefined} />
              <span className="ce-num ce-serif">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="ce-w" style={{ paddingBottom: 120 }}>
        <div className="ce-seo">
          <div>
            <span className="ce-eye">Corporate photography in Dubai</span>
            <h2 className="ce-serif ce-h2" style={{ marginTop: 14 }}>A corporate and event photographer <span className="ce-it">your team can rely on.</span></h2>
          </div>
          <div className="ce-seo-txt">
            <p>BreathART is a Dubai photography studio in Al Qusais with more than 12 years of experience. Our corporate photography covers everything a business needs to look professional online and in print: executive headshots, team photos, office and brand images, and full coverage of company events, in Dubai, Abu Dhabi and across the UAE.</p>
            <h3>Corporate headshots and team photos</h3>
            <p>We bring a mobile studio to your office, so your team is photographed in a few minutes each, with consistent lighting and backgrounds for your website, LinkedIn, press and company profile. Executives can also visit our studio for a private session.</p>
            <h3>What a corporate headshot session includes</h3>
            <p>Before the shoot we agree the look with you: a plain studio backdrop in grey, white or your brand colour, or a natural office background. Each person gets a few poses and can see the photos on a laptop straight away. You receive a tight head-and-shoulders crop for LinkedIn and badges and a wider crop for your website, in square and portrait formats, with light professional retouching that keeps everyone looking like themselves. New joiners can be photographed later in the same style, so your team page always matches. Planning a team photo day? Read our guide on <a href="https://www.linkedin.com/pulse/planning-team-headshot-day-dubai-practical-mlyif/" target="_blank" rel="noopener noreferrer">how to plan a team headshot day in Dubai</a>.</p>
            <h3>Headshots for every profession</h3>
            <p>We photograph headshots for doctors and clinic teams, lawyers and consultants, real estate agents and brokers, bankers, engineers, founders and HR teams building a company profile. Each industry needs a slightly different look, from a clean white backdrop for medical and legal websites to a natural office background for start-ups and agencies, and we plan the style with you before the shoot.</p>
            <h3>Corporate headshots in Abu Dhabi and Sharjah</h3>
            <p>Our team travels with the full mobile studio, so offices in Abu Dhabi, Sharjah, Ajman and across the UAE get the same lighting, backdrops and retouching as our Dubai clients. For large teams we can photograph several floors or branches over one or more days, keeping one consistent style across every location.</p>
            <h3>Office, brand and workplace photography</h3>
            <p>Beyond headshots, we photograph your office, reception, meeting rooms and people at work, for recruitment ads, your About page, annual reports and LinkedIn posts. These candid workplace images are often more useful for marketing than headshots alone, and we can capture both on the same day.</p>
            <h3>Event photography for conferences, launches and award nights</h3>
            <p>For full event coverage, see our <a href="/services/events">event photographer in Dubai</a> page. As an event photographer in Dubai, we cover conferences, exhibitions, product launches, gala dinners, award ceremonies, office inaugurations and year-end parties. We plan the run of show with your team, capture every speaker, VIP and award handover, and can deliver highlights the same day for social media. Read our guides to <a href="/blog/conference-exhibition-photography-dubai">conference and exhibition photography</a>, <a href="/blog/award-night-gala-dinner-photography-dubai">award night and gala dinner photography</a> and <a href="/blog/event-photography-abu-dhabi">event photography in Abu Dhabi</a>.</p>
            <h3>Corporate videography and social reels</h3>
            <p>One team covers photos, an event highlight film and vertical reels for Instagram, LinkedIn and TikTok, briefed once and delivered on the date we agree. Every project gets a clear, fixed quote before we start.</p>
          </div>
        </div>
      </section>

      <section id="film" className="ce-light">
        <div className="ce-w ce-sec ce-split">
          <div className="a">
            <span className="ce-eye" style={{ color: '#8A6053' }}>Event showreel</span>
            <h2 className="ce-serif ce-h2">See us <span style={{ fontStyle: 'italic', color: '#8A6053' }}>at work.</span></h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: '#4A403B' }}>Exhibitions, summits, launches and brand experiences across Dubai and Abu Dhabi — planned with your team, covered quietly and edited to your brand.</p>
            <div className="ce-ticks"><span>— On-site mobile studio</span><span>— Photo + film from one team</span><span>— Female photographer on request</span><span>— Delivered on the agreed date</span></div>
          </div>
          <div className="b">
            <video className="ce-video" src={`${A}showreel.mp4`} poster={`${A}poster-ai-everything.webp`} controls playsInline preload="none" aria-label="BreathART event showreel" />
          </div>
        </div>
      </section>

      <section className="ce-w" style={{ paddingTop: 120 }}>
        <div className="ce-split">
          <div className="a">
            <span className="ce-eye">Case study · YPO Middle East &amp; North Africa</span>
            <h2 className="ce-serif ce-h2">Bounce with <span className="ce-it">Mariam Azmy</span></h2>
            <p className="ce-muted" style={{ margin: 0, fontSize: 16, lineHeight: 1.65 }}>An evening of conversation and networking at Paros, Taj JLT, Dubai — the panel, the guests, the award moment and the view, captured in photo and an event film.</p>
            <span style={{ fontSize: 13, letterSpacing: 1.5, color: '#8E8177' }}>20 FEBRUARY 2026 · PAROS, TAJ JLT, DUBAI</span>
          </div>
          <div className="b">
            <video className="ce-video" src={`${A}ypo-film.mp4`} poster={`${A}ypo-panel.webp`} controls playsInline preload="none" aria-label="YPO event film by BreathART" />
          </div>
        </div>
        <div className="ce-g3img">
          <img src={`${A}ypo-panel.webp`} alt="Panel conversation at a YPO event in Dubai, photographed by BreathART" loading="lazy" />
          <img src={`${A}ypo-award.webp`} alt="Award moment at the YPO event" loading="lazy" />
          <img src={`${A}ypo-guests.webp`} alt="Guests at the YPO event" loading="lazy" />
        </div>
      </section>

      <section className="ce-w ce-sec ce-split" style={{ gap: 72 }}>
        <div className="ce-phone">
          <video src={`${A}inauguration-reel.mp4`} poster={`${A}inauguration.webp`} controls playsInline preload="none" aria-label="Office inauguration reel by BreathART" />
        </div>
        <div className="a" style={{ flex: '1 1 420px' }}>
          <span className="ce-eye">Reels for social</span>
          <h2 className="ce-serif ce-h2">Made for the feed, <span className="ce-it">not just the archive.</span></h2>
          <p className="ce-muted" style={{ margin: 0, fontSize: 16, lineHeight: 1.65 }}>Vertical reels for Instagram, LinkedIn and TikTok, cut from the same shoot as your photos — like this office inauguration we filmed for CWS Infra.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 15, color: '#E2D8CF' }}>
            <span>— Vertical 9:16 edits with music and your branding</span>
            <span>— Office openings, ceremonies and launches</span>
            <span>— Photos and reels from one booking</span>
          </div>
        </div>
      </section>

      <section id="work" className="ce-w" style={{ paddingBottom: 120 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 40 }}>
          <span className="ce-eye">Selected work</span>
          <h2 className="ce-serif ce-h2">From our recent events</h2>
        </div>
        <div className="ce-g4">
          <img className="big" src={`${A}exhibition-crowd.webp`} alt="Visitors at an exhibition in Dubai, corporate event photography by BreathART" loading="lazy" />
          <img src={`${A}emircom.webp`} alt="Emircom exhibition stand photographed by BreathART" loading="lazy" />
          <img src={`${A}dubai-skyline.webp`} alt="Dubai skyline, corporate photography location" loading="lazy" />
          <img src={`${A}yda-ceremony.webp`} alt="YDA opening ceremony, event photography in Dubai by BreathART" loading="lazy" />
          <img src={`${A}ypo-networking.webp`} alt="Guests networking at a YPO event" loading="lazy" />
        </div>
      </section>

      <section style={{ background: '#1B1714', borderTop: '1px solid #2E2621', borderBottom: '1px solid #2E2621' }}>
        <div className="ce-w ce-sec">
          <div className="ce-head">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span className="ce-eye">Headshot day</span>
              <h2 className="ce-serif ce-h2">Your whole team, <span style={{ fontStyle: 'italic' }}>one consistent look.</span></h2>
            </div>
            <p className="ce-muted" style={{ margin: 0, fontSize: 16, lineHeight: 1.6, maxWidth: 420 }}>We set up a mobile studio at your office. Each sitting takes a few minutes, so your team is back at work fast.</p>
          </div>
          <div className="ce-g4 ce-hs">
            <img src={`${A}headshot-smile.webp`} alt="Headshot style: bright and friendly" loading="lazy" style={{ objectPosition: 'center 30%' }} />
            <img src={`${A}headshot-bw.webp`} alt="Headshot style: black and white" loading="lazy" style={{ objectPosition: 'center 25%' }} />
            <img src={`${A}headshot-natural.webp`} alt="Headshot style: natural office light" loading="lazy" style={{ objectPosition: '38% center' }} />
            <img src={`${A}headshot-office.webp`} alt="Headshot style: modern office" loading="lazy" style={{ objectPosition: '60% center' }} />
          </div>
        </div>
      </section>

      <section className="ce-w ce-sec">
        <div className="ce-steps">
          {steps.map(([t, d], i) => (
            <div key={t}><span className="ce-serif" style={{ fontSize: 52, color: '#D8B58F', lineHeight: 1 }}>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section id="quote" className="ce-quote">
        <div className="ce-w ce-sec ce-split" style={{ alignItems: 'flex-start', gap: 56 }}>
          <div className="a">
            <h2 className="ce-serif ce-h2" style={{ color: '#FFFFFF' }}>Request a corporate &amp; event quote</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: '#F3E9E4' }}>Tell us the date, the number of people and what you need — we reply on WhatsApp with a clear, fixed quote.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 15, color: '#FFFFFF' }}>
              <a href={TEL} style={{ color: '#FFFFFF', textDecoration: 'none' }}>WhatsApp / call · +971 52 640 0679</a>
              <span>Studio · 12 22A Street, Al Qusais, Dubai</span>
            </div>
          </div>
          <div className="b"><QuoteForm /></div>
        </div>
      </section>

      <section className="ce-w ce-sec">
        <div className="ce-faq">
          <h2 className="ce-serif ce-h2" style={{ textAlign: 'center', marginBottom: 24 }}>Questions we get asked</h2>
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <section className="ce-foot">
        <div className="ce-w" style={{ paddingTop: 88 }}>
          <div className="ce-foot-top">
            <h2 className="ce-serif" style={{ margin: 0, fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 0.98, maxWidth: 760 }}>Let&apos;s make your next event <span className="ce-it">unforgettable.</span></h2>
            <a className="ce-btn" href={WA} target="_blank" rel="noopener noreferrer">START YOUR QUOTE</a>
          </div>
          <div className="ce-foot-cols">
            <div>
              <div className="ce-brand">
                <img src="/assets/logo/apple-touch-icon.png" alt="BreathART logo" width="56" height="56" style={{ borderRadius: 8 }} />
                <span className="ce-brand-txt" aria-label="BreathART">
                  <span className="en">BreathART</span>
                  <span className="ar" lang="ar" dir="rtl">بريث آرت</span>
                </span>
              </div>
              <span className="ce-serif" style={{ fontStyle: 'italic', fontSize: 20, color: '#D8B58F' }}>Art on your every breath</span>
            </div>
            <div><span className="ce-k">SERVICES</span><span>Executive headshots</span><span>Conferences &amp; exhibitions</span><span>Launches &amp; award nights</span><span>Inaugurations</span><span>Corporate films &amp; reels</span></div>
            <div><span className="ce-k">VISIT</span><span>12 22A Street, Al Qusais, Dubai</span><span>Abu Dhabi &amp; on-site across the UAE</span></div>
            <div><span className="ce-k">CONTACT</span><a href={TEL} style={{ color: '#F4EEE8', fontSize: 18 }}>+971 52 640 0679</a><a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp us</a></div>
          </div>
          <div className="ce-bar"><span>© 2026 BreathART Studio · Dubai &amp; Abu Dhabi</span><span>★ RATED 4.9 ON GOOGLE</span></div>
        </div>
      </section>
    </main>
  );
}
