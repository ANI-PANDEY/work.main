import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FoodSection from './components/FoodSection';
import RestaurantSection from './components/RestaurantSection';
import EventsSection from './components/EventsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans antialiased text-secondary bg-surface min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <FoodSection />
        <RestaurantSection />
        <EventsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
