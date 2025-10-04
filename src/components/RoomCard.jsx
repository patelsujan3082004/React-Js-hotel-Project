import React from 'react';

export default function RoomCardList() {
  // Array of room objects
  const rooms = [
    {
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7hE3rm-Z192wofTIdg-FY7Ird4RD4UNbqnA&s',
      name: "Deluxe Room",
      price: 2500,
      meta: ["2 Guests", "1 Bed", "Free Wi-Fi"]
    },
    {
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7hE3rm-Z192wofTIdg-FY7Ird4RD4UNbqnA&s',
      name: "Suite Room",
      price: 4500,
      meta: ["4 Guests", "2 Beds", "Sea View"]
    },
    {
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7hE3rm-Z192wofTIdg-FY7Ird4RD4UNbqnA&s',
      name: "Standard Room",
      price: 1800,
      meta: ["2 Guests", "1 Bed", "Breakfast Included"]
    },
    {
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7hE3rm-Z192wofTIdg-FY7Ird4RD4UNbqnA&s',
      name: "Family Room",
      price: 3500,
      meta: ["3 Guests", "2 Beds", "City View"]
    },
  ];

  // Single RoomCard component
  const RoomCard = ({ img, name, price, meta }) => (
    <article className="card">
      <div className="card__imgWrap">
        <img src={img} alt={name} className="card__img" />
        <span className="card__badge">₹{price}/night</span>
      </div>
      <div className="card__body">
        <h4 className="card__title">{name}</h4>
        <ul className="card__meta">
          {meta.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      </div>
    </article>
  );

  return (
    <div className="room-list">
      {rooms.slice(0, 3).map((room, index) => (
        <RoomCard
          key={index}
          img={room.img}
          name={room.name}
          price={room.price}
          meta={room.meta}
        />
      ))}
    </div>
  );
}
