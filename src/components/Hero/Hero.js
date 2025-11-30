import React from 'react';
import './Hero.css';
import { images } from '../../utils/imageLoader';

// Hero background will be automatically loaded if hero-bg.jpg exists
const heroBg = images.heroBg;

/**
 * Hero Section Component
 * 
 * Features:
 * - Eye-catching title and subtitle
 * - Call-to-action button
 * - Beautiful gradient background with purple theme
 * - Responsive design for all screen sizes
 * - Smooth animations
 */
const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-section relative overflow-hidden">
      {/* Background - Automatically uses hero-bg.jpg if it exists, otherwise uses gradient */}
      {heroBg ? (
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-dark-purple-900 bg-opacity-70"></div>
        </div>
      ) : (
        <div className="hero-background"></div>
      )}
      
      {/* Content */}
      <div className="relative z-10 section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Build Something
              <span className="block text-dark-purple-200 mt-2 italic">
                Amazing Today
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
              We're not just another agency. We're your partners in turning wild ideas 
              into digital reality. Let's create something that matters.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
              <button
                onClick={scrollToContact}
                className="btn-primary text-lg px-10 py-4 flex items-center space-x-2"
              >
                <span>Let's Talk</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('services');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="btn-secondary text-lg px-10 py-4"
              >
                What We Do
              </button>
            </div>

            {/* Decorative Elements */}
            <div className="mt-16 flex justify-center space-x-4">
              <div className="w-2 h-2 bg-dark-purple-300 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-dark-purple-300 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-dark-purple-300 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

