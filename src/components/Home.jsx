import React from 'react';
import Hero from './Hero';
// ...rest of imports
import Stats from './Stats';
import CollectionsCarousel from './CollectionsCarousel';
import RoomsGrid from './RoomsGrid';
import VideoBanner from './VideoBanner';
import Accommodations from './Accommodations';
import FAQ from './FAQ';
import Footer from './Footer';
import { roomCollections, suites } from '../data/rooms';
import './home.css';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="intro">
        <p>Since 2016, we’ve been helping travelers find stays they love—effortlessly—by crafting unforgettable journeys with design‑led spaces and seamless tech.</p>
      </section>
      <Stats />
      {/* <CollectionsCarousel title="Our Exquisite Room Collections" items={roomCollections} /> */}
      {/* <RoomsGrid title="Explore Rooms and Suites" items={suites} /> */}
      {/* <VideoBanner /> */}
      <Accommodations />
      <section className="offerCta">
        <h3>Discover Our Best Offers</h3>
        <p>Book direct for best price guarantee, complimentary services, and exclusive experiences.</p>
        <button className="btn btn--outline">Book your visit appointment</button>
      </section>
      <FAQ />
      <Footer />
    </>
  );
}
