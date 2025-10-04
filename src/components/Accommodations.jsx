import React from 'react';
export default function Accommodations() {
  const items = [
    { title: 'Double Room Deluxe', img: 'https://www.pearlhotelnyc.com/hs-fs/hubfs/2.jpg?width=992&height=661&name=2.jpg' },
    { title: 'Sea View Lounge', img: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/59/14/ba/sea-view-resort-spa-koh.jpg?w=700&h=-1&s=1' },
    { title: 'Infinity Pool', img: 'https://media.istockphoto.com/id/2110310187/photo/luxury-tropical-pool-villa-at-dusk.jpg?s=612x612&w=0&k=20&c=r8UTpMnbLWD_DOKHAcu6dw-MJEcGg0CTqt0ICa84D84=' }
  ];
  return (
    <section className="accommodations">
      <h3 className="sectionTitle">Our Accommodations</h3>
      <div className="accommodations__grid">
        {items.map((it) => (
          <figure className="accommodations__card" key={it.title}>
            <img src={it.img} alt={it.title} />
            <figcaption>{it.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
