import HeaderWithMarquee from '@components/nav-marque';
import React from 'react';
import Blog from './components/blog';
import Materials from './components/material';
import EventsAndLibrary from './components/events';
import Library from './components/library';
import Contact from './components/contact';
import Footer from '@components/footer';
import { getMarque } from 'api/home';

export default async function ResourcesPage() {
  const marque = await getMarque();
  return (
    <main className="bg-white text-black ">
      <HeaderWithMarquee marque={marque} />
      <div className=' py-12 max-w-7xl mx-auto'>
        <Blog />
        <Materials />
        <EventsAndLibrary />
        <Library />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
