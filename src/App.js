import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

/**
 * Main App Component
 * 
 * This is the root component that renders all sections of the landing page:
 * - Header (with navigation)
 * - Hero section
 * - Services section
 * - About Us section
 * - Contact form
 * - Footer
 */
function App() {
  return (
    <div className="App min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

