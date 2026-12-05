'use client';

import { useState } from 'react';

const services = ['Headshots / team photos', 'Conference / exhibition', 'Launch / award night', 'Inauguration / celebration', 'Corporate film / reels'];

const field = { height: 46, border: '1px solid #CDBFB8', padding: '0 12px', font: 'inherit', fontSize: 16, background: '#FFFFFF', color: '#1F1A17', width: '100%' };
const label = { display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, letterSpacing: 1, color: '#4A403B' };

export default function QuoteForm() {
  const [f, setF] = useState({ name: '', company: '', service: services[0], date: '', details: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const send = (e) => {
    e.preventDefault();
    const lines = [
      "Hi BreathART! I'd like a quote for corporate / event photography.",
      f.name && `Name: ${f.name}`,
      f.company && `Company: ${f.company}`,
      `Service: ${f.service}`,
      f.date && `Date: ${f.date}`,
      f.details && `Details: ${f.details}`,
    ].filter(Boolean);
    if (window.gtag) window.gtag('event', 'conversion', { send_to: 'AW-18311468279/oGJiCP3Ro44dEPepy5tE' });
    window.open('https://wa.me/971526400679?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  };

  return (
    <form onSubmit={send} style={{ background: '#FAF7F4', color: '#1F1A17', padding: 32, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
      <label style={label}>NAME<input style={field} value={f.name} onChange={set('name')} autoComplete="name" /></label>
      <label style={label}>COMPANY<input style={field} value={f.company} onChange={set('company')} autoComplete="organization" /></label>
      <label style={label}>SERVICE
        <select style={{ ...field, padding: '0 10px' }} value={f.service} onChange={set('service')}>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label style={label}>EVENT DATE<input type="date" style={field} value={f.date} onChange={set('date')} /></label>
      <label style={{ ...label, gridColumn: '1 / -1' }}>PEOPLE / GUESTS &amp; DETAILS
        <textarea rows={3} style={{ ...field, height: 'auto', padding: '10px 12px', resize: 'vertical' }} value={f.details} onChange={set('details')} />
      </label>
      <button type="submit" style={{ gridColumn: '1 / -1', height: 54, border: 'none', background: '#1F1A17', color: '#FFFFFF', font: 'inherit', fontSize: 13, fontWeight: 600, letterSpacing: 2, cursor: 'pointer' }}>SEND ON WHATSAPP</button>
    </form>
  );
}
