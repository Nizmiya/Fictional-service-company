import React from 'react';
import './Hero.css';
import heroImage from '../../assets/images/Hero section/Hero.png';


const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-section relative overflow-hidden">
      {/* Background - Gradient background */}
      <div className="hero-background"></div>
      
      {/* Content */}
      <div className="relative z-10 section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="text-center lg:text-left">
              {/* Main Title with Animation */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                <span className="hero-text-animate inline-block">Build Something</span>
                <span className="block text-dark-purple-200 mt-2 italic hero-text-animate-delay">
                  Amazing Today
                </span>
              </h1>

              {/* Subtitle with Animation */}
              <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed hero-subtitle-animate">
                We're not just another agency. We're your partners in turning wild ideas 
                into digital reality. Let's create something that matters.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center animate-slide-up">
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
              <div className="mt-16 flex justify-center lg:justify-start space-x-4">
                <div className="w-2 h-2 bg-dark-purple-300 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-dark-purple-300 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-dark-purple-300 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>

            {/* Right Side - Hero Image */}
            <div className="hero-image-container flex justify-center lg:justify-end">
              <div className="hero-image-wrapper relative">
                <div className="hero-image-border">
                  <img
                    src={heroImage}
                    alt="Hero"
                    className="hero-image w-full max-w-md lg:max-w-lg rounded-lg"
                  />
                </div>
                {/* Animated Border Glow */}
                <div className="hero-image-glow absolute inset-0 rounded-lg"></div>
              </div>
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

