import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Pillars } from './components/Pillars';
import { Speakers } from './components/Speakers';
import { Membership } from './components/Membership';
import { Testimonials } from './components/Testimonials';
import { Heritage } from './components/Heritage';
import { JoinCTA } from './components/JoinCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main data-density="comfortable" data-accent="balanced">
        <Hero variant="heritage" />
        <Pillars />
        <Speakers showCount={true} />
        <Membership />
        <Testimonials />
        <Heritage />
        <JoinCTA />
      </main>
      <Footer />
    </>
  );
}
