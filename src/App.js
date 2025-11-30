import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import About from './components/About/About';
import Works from './components/Works/Works';
import Pricing from './components/Pricing/Pricing';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

/**
 * Main App Component
 * 
 * This is the root component that renders all sections of the landing page:
 * - Header (with navigation)
 * - Hero section
 * - About Us section
 * - Services section
 * - Works/Portfolio section
 * - Contact form
 * - Footer
 */
function App() {
  return (
    <div className="App min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Works />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

