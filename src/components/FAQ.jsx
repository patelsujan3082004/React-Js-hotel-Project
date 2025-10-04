import { useState } from 'react';
import React from 'react';

const faqs = [
  { q: 'What makes your projects unique?', a: 'Signature service, private workshops, customized itineraries, and curated stays focused on comfort and style.' },
  { q: 'Do you offer customization options?', a: 'Yes, bookings can be tailored with add‑on services, room upgrades, and late checkout on request.' },
  { q: 'What amenities are included in the properties?', a: 'High‑speed Wi‑Fi, in‑room dining, wellness access, airport transfers, and concierge support.' },
  { q: 'How can I schedule a visit?', a: 'Use the “Book your visit” button or call reception; confirmations are sent by email and SMS.' }
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="faq">
      <div className="faq__left">
        <h3>Everything you need to know right now</h3>
        <div className="faq__image" aria-hidden="true">FAQ</div>
      </div>
      <div className="faq__list">
        {faqs.map((f, i) => (
          <div className={`faq__item ${open === i ? 'open' : ''}`} key={f.q}>
            <button className="faq__question" onClick={() => setOpen(open === i ? null : i)}>
              {f.q}
              <span className="faq__icon">{open === i ? '−' : '+'}</span>
            </button>
            <div className="faq__answer">
              <p>{f.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
