import { useRef } from 'react';
import RoomCard from './RoomCard';
import React from 'react';

export default function CollectionsCarousel({ title, items }) {
  const scroller = useRef(null);
  const scrollBy = (dir) => scroller.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  return (
    <section className="carousel">
      <div className="sectionHead">
        <h3>{title}</h3>
        <div className="carousel__nav">
          <button aria-label="Prev" onClick={() => scrollBy(-1)}>&larr;</button>
          <button aria-label="Next" onClick={() => scrollBy(1)}>&rarr;</button>
        </div>
      </div>
      <div className="carousel__track" ref={scroller}>
        {items.map((r) => (
          <RoomCard key={r.id} {...r} />
        ))}
      </div>
    </section>
  );
}
