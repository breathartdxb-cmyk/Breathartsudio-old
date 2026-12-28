import Link from 'next/link';
import Image from 'next/image';

// Site footer: espresso background with gold line-art vectors, inline SVG icons (no icon font needed).

const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/search/?api=1&query=BreathART+Photography+Studio+Al+Qusais+Dubai';

const I = {
  mail: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  phone: <path d="M6.6 3.5l3 .4 1.2 4-2 1.6a12 12 0 0 0 5.7 5.7l1.6-2 4 1.2.4 3c0 1-1 2-2 2A17 17 0 0 1 4.6 5.5c0-1 1-2 2-2z" />,
  pin: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.6" /></>,
  whatsapp: <><path d="M4.2 19.8l1.1-3.9A8.3 8.3 0 1 1 8.4 19z" /><path d="M9 8.3c.2-.5.5-.6.8-.6h.5l1 2.2-.6.9c.5 1 1.3 1.8 2.3 2.3l.9-.6 2.2 1v.5c0 .3-.2.7-.6.9-.7.4-1.9.4-3.6-.6a8 8 0 0 1-2.9-3c-.6-1.3-.5-2.3 0-3z" /></>,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" /></>,
  facebook: <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21" />,
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.2v5.6l4.8-2.8z" /></>,
  linkedin: <><rect x="3.5" y="3.5" width="17" height="17" rx="2.5" /><path d="M7.8 10.5v6M7.8 7.6v.1M11.3 16.5v-6M11.3 13c0-1.5 1-2.6 2.4-2.6s2.2 1 2.2 2.6v3.5" /></>,
  pinterest: <><circle cx="12" cy="12" r="8.5" /><path d="M10.8 20.2l1.6-7.4M11 13.6c.3 1 1.2 1.5 2.2 1.5 2 0 3.2-1.9 3.2-4.2 0-2.4-1.9-4-4.4-4-2.8 0-4.5 2-4.5 4.1 0 .9.4 1.8 1 2.2" /></>,
};

function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {I[name]}
    </svg>
  );
}

function GoogleG({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

// Decorative line art (gold, very low opacity)
function Aperture() {
  return (
    <svg className="ftx-ap" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <circle cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="78" />
      <circle cx="100" cy="100" r="30" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} d="M100 22 L148 75" transform={`rotate(${a} 100 100)`} />
      ))}
      {Array.from({ length: 48 }, (_, i) => (
        <path key={i} d={i % 4 === 0 ? 'M100 4v8' : 'M100 4v4'} transform={`rotate(${i * 7.5} 100 100)`} />
      ))}
    </svg>
  );
}

function Sprig({ className }) {
  return (
    <svg className={className} viewBox="0 0 160 260" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" aria-hidden="true">
      <path d="M80 255C78 190 84 120 112 10" />
      {[[40, -1], [70, 1], [100, -1], [130, 1], [160, -1], [190, 1], [215, -1]].map(([y, s]) => {
        const x = 80 + (255 - y) * 0.12;
        return (
          <path
            key={y}
            d={`M${x} ${y + 20}c${s * 10} -6 ${s * 34} -14 ${s * 44} -36c${-s * 22} 0 ${-s * 38} 16 ${-s * 44} 36z`}
          />
        );
      })}
    </svg>
  );
}

function Ornament() {
  return (
    <div className="ftx-orn" aria-hidden="true">
      <span />
      <svg viewBox="0 0 64 24" width="64" height="24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M32 3l5 9-5 9-5-9z" />
        <path d="M2 12h18M44 12h18" />
        <circle cx="22" cy="12" r="1.6" fill="currentColor" />
        <circle cx="42" cy="12" r="1.6" fill="currentColor" />
      </svg>
      <span />
    </div>
  );
}

const CSS = `
.ftx{position:relative;overflow:hidden;background:radial-gradient(1200px 500px at 85% 0%,#3a251c 0%,transparent 60%),#241712;color:rgba(250,245,240,.82);padding:0 clamp(1.25rem,4vw,3rem) 2rem}
.ftx-wave{display:block;width:100%;height:48px;color:#c9a46a;opacity:.45;margin:0 auto}
.ftx-ap{position:absolute;right:-90px;top:60px;width:420px;height:420px;color:#c9a46a;opacity:.07;pointer-events:none}
.ftx-sp1{position:absolute;left:-30px;bottom:40px;width:170px;color:#c9a46a;opacity:.12;pointer-events:none}
.ftx-sp2{position:absolute;right:28%;bottom:-40px;width:110px;color:#c9a46a;opacity:.07;transform:scaleX(-1) rotate(-8deg);pointer-events:none}
.ftx-in{position:relative;max-width:1200px;margin:0 auto}
.ftx-top{text-align:center;padding:clamp(2.5rem,5vw,3.5rem) 0 clamp(2.5rem,5vw,3.5rem)}
.ftx-top p{font-family:var(--font-playfair),Georgia,serif;font-style:italic;font-size:clamp(1.4rem,2.6vw,2rem);color:#f3e7d6;margin:.9rem 0 0}
.ftx-orn{display:flex;align-items:center;justify-content:center;gap:14px;color:#c9a46a}
.ftx-orn span{height:1px;width:min(22vw,180px);background:linear-gradient(90deg,transparent,rgba(201,164,106,.6))}
.ftx-orn span:last-child{transform:scaleX(-1)}
.ftx-grid{display:grid;grid-template-columns:1.35fr 1fr 1fr 1.25fr;gap:clamp(2rem,4vw,3.5rem);padding-bottom:3rem}
.ftx h3{display:flex;align-items:center;gap:10px;color:#c9a46a;font-size:.78rem;letter-spacing:.28em;text-transform:uppercase;font-weight:600;margin:0 0 1.5rem}
.ftx h3:before{content:'';width:7px;height:7px;border:1px solid #c9a46a;transform:rotate(45deg)}
.ftx ul{list-style:none;margin:0;padding:0;display:grid;gap:.85rem}
.ftx ul a{color:rgba(250,245,240,.78);text-decoration:none;font-size:.95rem;transition:color .3s,padding .3s}
.ftx ul a:hover{color:#f3d9a8;padding-left:4px}
.ftx-desc{font-size:.93rem;line-height:1.8;margin:1.3rem 0 1.4rem;color:rgba(250,245,240,.7)}
.ftx-badges{display:flex;flex-wrap:wrap;gap:10px}
.ftx-badge{display:inline-flex;align-items:center;gap:8px;background:#fff;border-radius:999px;padding:6px 14px 6px 8px;font-size:12.5px;font-weight:600;color:#2a1d18;text-decoration:none}
.ftx-badge .st{color:#f4b400;letter-spacing:1px}
.ftx-badge img{height:38px;width:auto;margin:-9px -6px}
.ftx-c{display:flex;gap:12px;align-items:flex-start;margin-bottom:1rem;font-size:.93rem}
.ftx-c svg{flex:none;color:#c9a46a;margin-top:2px}
.ftx-c div{display:grid;gap:.3rem}
.ftx-c a,.ftx-c span{color:rgba(250,245,240,.82);text-decoration:none}
.ftx-c a:hover{color:#f3d9a8}
.ftx-soc{display:flex;flex-wrap:wrap;gap:8px;margin-top:1.4rem}
.ftx-soc a{width:38px;height:38px;border-radius:50%;border:1px solid rgba(201,164,106,.45);display:inline-flex;align-items:center;justify-content:center;color:#e8cf9f;transition:all .3s}
.ftx-soc a:hover{background:#c9a46a;color:#241712;border-color:#c9a46a;transform:translateY(-2px)}
.ftx-group{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem 2rem;border-top:1px solid rgba(201,164,106,.18);border-bottom:1px solid rgba(201,164,106,.18);padding:1.4rem 0}
.ftx-group .gl{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem 1.4rem;font-size:.78rem;letter-spacing:.12em;text-transform:uppercase}
.ftx-group .gl b{color:#c9a46a;font-weight:600}
.ftx-group .gl a,.ftx-group .gl span{color:rgba(250,245,240,.6);text-decoration:none}
.ftx-group .gl img{height:30px;width:auto;border-radius:6px}
.ftx-land{border:1px solid rgba(201,164,106,.5);color:#e8cf9f;text-decoration:none;font-size:.74rem;letter-spacing:.16em;text-transform:uppercase;padding:.75rem 1.4rem;transition:all .3s}
.ftx-land:hover{background:#c9a46a;color:#241712}
.ftx-bot{text-align:center;padding-top:1.6rem;font-size:.82rem;color:rgba(250,245,240,.55);display:grid;gap:.4rem}
.ftx-bot a{color:#c9a46a;font-weight:600;text-decoration:none}
@media(max-width:980px){.ftx-grid{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.ftx-grid{grid-template-columns:1fr 1fr;gap:2.2rem 1.4rem}.ftx-brand,.ftx-contact{grid-column:span 2}.ftx-ap{width:260px;height:260px;right:-80px;top:20px}.ftx-group{justify-content:center;text-align:center}.ftx-group .gl{justify-content:center}}
`;

export default function Footer() {
  return (
    <footer className="ftx">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <svg className="ftx-wave" viewBox="0 0 1200 48" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <path d="M0 24 C 150 4, 300 44, 450 24 S 750 4, 900 24 S 1100 44, 1200 24" />
        <path d="M0 30 C 150 10, 300 50, 450 30 S 750 10, 900 30 S 1100 50, 1200 30" opacity=".5" />
      </svg>
      <Aperture />
      <Sprig className="ftx-sp1" />
      <Sprig className="ftx-sp2" />

      <div className="ftx-in">
        <div className="ftx-top">
          <Ornament />
          <p>Every moment, beautifully kept.</p>
        </div>

        <div className="ftx-grid">
          <div className="ftx-brand">
            <Link href="/" aria-label="BreathART Photography home">
              <Image src="/assets/logo/BreathArt Photography new Logo.png" alt="BreathART Photography logo" width={182} height={45} style={{ height: '45px', width: 'auto' }} />
            </Link>
            <p className="ftx-desc">
              Premium photography at affordable prices: family, newborn, cake smash, wedding, corporate and commercial. Studio in Al Qusais, Dubai, with home sessions across the UAE. Part of BreathART Group.
            </p>
            <div className="ftx-badges">
              <a className="ftx-badge" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
                <GoogleG size={18} /> 4.9 <span className="st">★★★★★</span> Rated on Google
              </a>
              <span className="ftx-badge">
                We accept
                <Image src="/assets/logo/tabby-logo.svg" alt="Tabby" width={56} height={32} style={{ width: 'auto' }} />
                <Image src="/assets/logo/tamara-logo.webp" alt="Tamara" width={56} height={32} style={{ width: 'auto' }} />
              </span>
            </div>
          </div>

          <div>
            <h3>Services</h3>
            <ul>
              <li><Link href="/newborn-photography-dubai">Newborn Photography</Link></li>
              <li><Link href="/services/family-couple">Maternity, Cake Smash &amp; Family</Link></li>
              <li><Link href="/services/wedding">Wedding Photography</Link></li>
              <li><Link href="/services/corporate">Corporate Photography &amp; Headshots</Link></li>
              <li><Link href="/services/events">Event Photography</Link></li>
              <li><Link href="/services/videography">Videography</Link></li>
            </ul>
          </div>

          <div>
            <h3>Studio</h3>
            <ul>
              <li><Link href="/about">Our Philosophy</Link></li>
              <li><Link href="/offers">Special Catalogs</Link></li>
              <li><Link href="/contact">Book Session</Link></li>
              <li><Link href="/contact">Inquiries</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div className="ftx-contact">
            <h3>Get in touch</h3>
            <div className="ftx-c">
              <Icon name="pin" />
              <div><span>12 22A Street, Al Qusais, Dubai</span></div>
            </div>
            <div className="ftx-c">
              <Icon name="mail" />
              <div>
                <a href="mailto:info@breathartstudio.com">info@breathartstudio.com</a>
                <a href="mailto:Breathartdxb@gmail.com">Breathartdxb@gmail.com</a>
              </div>
            </div>
            <div className="ftx-c">
              <Icon name="phone" />
              <div>
                <a href="tel:+971526400679">+971 52 640 0679</a>
                <a href="tel:+971522150837">+971 52 215 0837</a>
              </div>
            </div>
            <div className="ftx-soc">
              <a href="https://wa.me/971526400679" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Icon name="whatsapp" /></a>
              <a href="https://www.instagram.com/breathart.photography" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon name="instagram" /></a>
              <a href="https://www.facebook.com/share/193V3fhepb/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon name="facebook" /></a>
              <a href="https://www.youtube.com/@BreathArtphotogrpahy" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon name="youtube" /></a>
              <a href="https://www.linkedin.com/company/135298125/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
              <a href="https://in.pinterest.com/breathart_little_world/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest"><Icon name="pinterest" /></a>
            </div>
          </div>
        </div>

        <div className="ftx-group">
          <div className="gl">
            <b>BreathART Group</b>
            <a href="https://breathartstudio.com" aria-label="BreathART Photography">
              <Image src="/assets/logo/photography-logo.webp" alt="BreathART Photography logo" width={30} height={30} style={{ width: 'auto' }} />
            </a>
            <span>Forventures</span>
            <a href="https://tradelicencedxb.com" target="_blank" rel="noopener noreferrer">TradeLicenceDXB</a>
            <a href="https://www.breathartinstitute.in/" target="_blank" rel="noopener noreferrer" aria-label="BICT – BreathART Institute">
              <Image src="/assets/logo/institute_logo.png" alt="BICT logo" width={54} height={30} style={{ width: 'auto' }} />
            </a>
          </div>
          <Link href="/landing" className="ftx-land">View studio landing page</Link>
        </div>

        <div className="ftx-bot">
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} BreathART Photography Studio · A BreathART Group company.</p>
          <p style={{ margin: 0 }}>
            Developed by{' '}
            <a href="https://www.instagram.com/intellex.web" target="_blank" rel="noopener noreferrer">Intellex</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
