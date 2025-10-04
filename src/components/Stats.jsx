import React from 'react';
const items = [
  { value: '98%', label: 'Positive Feedback' },
  { value: '15+', label: 'Years of Experience' },
  { value: '25K+', label: 'Happy Clients' }
];

export default function Stats() {
  return (
    <section className="stats">
      {items.map((it) => (
        <div className="stat" key={it.label}>
          <div className="stat__value">{it.value}</div>
          <div className="stat__label">{it.label}</div>
        </div>
      ))}
    </section>
  );
}
