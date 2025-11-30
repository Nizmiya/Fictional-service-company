import React, { useState, useEffect } from 'react';
import './Header.css';
import { images } from '../../utils/imageLoader';

const logo = images.logo;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll event to add shadow effect and detect active section
  useEffect(() => {
    const sections = ['home', 'about', 'services', 'works', 'pricing', 'contact'];
    
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Detect which section is currently in view
      const scrollPosition = window.scrollY + 100; // Offset for header height

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Check on initial load
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section with header offset - reduced spacing
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = window.innerWidth < 768 ? 55 : 60;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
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
              className={`nav-link text-white hover:text-dark-purple-200 transition-colors duration-300 font-medium ${
                activeSection === 'home' ? 'active' : ''
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`nav-link text-white hover:text-dark-purple-200 transition-colors duration-300 font-medium ${
                activeSection === 'about' ? 'active' : ''
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className={`nav-link text-white hover:text-dark-purple-200 transition-colors duration-300 font-medium ${
                activeSection === 'services' ? 'active' : ''
              }`}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('works')}
              className={`nav-link text-white hover:text-dark-purple-200 transition-colors duration-300 font-medium ${
                activeSection === 'works' ? 'active' : ''
              }`}
            >
              Our Works
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className={`nav-link text-white hover:text-dark-purple-200 transition-colors duration-300 font-medium ${
                activeSection === 'pricing' ? 'active' : ''
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`nav-link text-white hover:text-dark-purple-200 transition-colors duration-300 font-medium ${
                activeSection === 'contact' ? 'active' : ''
              }`}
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
              className={`block w-full text-left text-white hover:text-dark-purple-200 py-2 px-4 rounded-lg hover:bg-dark-purple-800 transition-colors duration-300 ${
                activeSection === 'home' ? 'bg-dark-purple-800 text-dark-purple-200' : ''
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`block w-full text-left text-white hover:text-dark-purple-200 py-2 px-4 rounded-lg hover:bg-dark-purple-800 transition-colors duration-300 ${
                activeSection === 'about' ? 'bg-dark-purple-800 text-dark-purple-200' : ''
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className={`block w-full text-left text-white hover:text-dark-purple-200 py-2 px-4 rounded-lg hover:bg-dark-purple-800 transition-colors duration-300 ${
                activeSection === 'services' ? 'bg-dark-purple-800 text-dark-purple-200' : ''
              }`}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('works')}
              className={`block w-full text-left text-white hover:text-dark-purple-200 py-2 px-4 rounded-lg hover:bg-dark-purple-800 transition-colors duration-300 ${
                activeSection === 'works' ? 'bg-dark-purple-800 text-dark-purple-200' : ''
              }`}
            >
              Our Works
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className={`block w-full text-left text-white hover:text-dark-purple-200 py-2 px-4 rounded-lg hover:bg-dark-purple-800 transition-colors duration-300 ${
                activeSection === 'pricing' ? 'bg-dark-purple-800 text-dark-purple-200' : ''
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`block w-full text-left text-white hover:text-dark-purple-200 py-2 px-4 rounded-lg hover:bg-dark-purple-800 transition-colors duration-300 ${
                activeSection === 'contact' ? 'bg-dark-purple-800 text-dark-purple-200' : ''
              }`}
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

