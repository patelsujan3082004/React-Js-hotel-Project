import RoomCard from './RoomCard';
import React from 'react';

export default function RoomsGrid({ title, items }) {
  return (
    <section className="roomsGrid">
      <h3 className="sectionTitle">{title}</h3>
      <div className="grid">
        {items.map((r) => (
          <RoomCard key={r.id} {...r} />
        ))}
      </div>
    </section>
  );
}
