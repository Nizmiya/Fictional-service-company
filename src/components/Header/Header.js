import React, { useState, useEffect } from 'react';
import './Header.css';
import { images } from '../../utils/imageLoader';

// Logo will be automatically loaded if logo.png exists in src/assets/images/
const logo = images.logo;

/**
 * Header Component
 * 
 * Features:
 * - Logo on the left
 * - Navigation links on the right (Home, Services, About, Contact)
 * - Sticky header that stays at top on scroll
 * - Responsive hamburger menu for mobile devices
 * - Smooth scroll to sections
 */
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll event to add shadow effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false); // Close mobile menu after clicking
    }
  };

  return (
    <header
      className={`header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'shadow-lg' : 'shadow-md'
      }`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection('home')}
              className="hover:opacity-80 transition-opacity duration-300 flex items-center space-x-3"
            >
              {/* Logo image + Company name */}
              {logo ? (
                <>
                  <img src={logo} alt="NZ Tech Flow Logo" className="h-10 w-auto" />
                  <span className="text-white text-xl font-bold">
                    <span className="text-dark-purple-200">NZ Tech</span>
                    <span className="text-white"> Flow</span>
                  </span>
                </>
              ) : (
                <span className="text-white text-lg font-semibold">NZ Tech Flow</span>
              )}
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="nav-link text-white hover:text-dark-purple-200 transition-colors duration-300 font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="nav-link text-white hover:text-dark-purple-200 transition-colors duration-300 font-medium"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="nav-link text-white hover:text-dark-purple-200 transition-colors duration-300 font-medium"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="nav-link text-white hover:text-dark-purple-200 transition-colors duration-300 font-medium"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none focus:ring-2 focus:ring-dark-purple-300 rounded-lg p-2"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? 'max-h-64 opacity-100'
              : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-2 bg-dark-purple-900">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left text-white hover:text-dark-purple-200 py-2 px-4 rounded-lg hover:bg-dark-purple-800 transition-colors duration-300"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-white hover:text-dark-purple-200 py-2 px-4 rounded-lg hover:bg-dark-purple-800 transition-colors duration-300"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-white hover:text-dark-purple-200 py-2 px-4 rounded-lg hover:bg-dark-purple-800 transition-colors duration-300"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left text-white hover:text-dark-purple-200 py-2 px-4 rounded-lg hover:bg-dark-purple-800 transition-colors duration-300"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

