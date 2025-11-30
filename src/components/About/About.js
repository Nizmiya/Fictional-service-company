import React from 'react';
import './About.css';
import { images } from '../../utils/imageLoader';

// About image will be automatically loaded if about-image.jpg exists
const aboutImage = images.aboutImage;

/**
 * About Us Section Component
 * 
 * Features:
 * - Company information and mission
 * - Modern layout with text and visual elements
 * - Responsive design
 * - Purple theme integration
 */
const About = () => {
  return (
    <section id="about" className="about-section section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="animate-fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-dark-purple-900 mb-6">
              Who We Are
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="text-lg">
                Hey, we're <span className="font-semibold text-dark-purple-600">NZ Tech Flow</span>. 
                Started as a small team of developers who got tired of seeing bad websites and decided to do something about it. 
                That was a few years ago, and we're still here, still building cool stuff.
              </p>
              <p className="text-lg">
                We're not the biggest agency out there, and that's kind of the point. When you work with us, 
                you get actual humans who care about your project. No account managers, no middlemen - just 
                developers and designers who know their stuff.
              </p>
              <p className="text-lg">
                Our approach? Keep it simple, make it work, and don't overcomplicate things. We've learned 
                that the best solutions are usually the ones that solve real problems, not the ones with 
                the fanciest tech stack.
              </p>
            </div>

            {/* Key Features */}
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6 text-dark-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-dark-purple-900">Expert Team</h4>
                  <p className="text-sm text-gray-600">Skilled professionals</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6 text-dark-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-dark-purple-900">Quality First</h4>
                  <p className="text-sm text-gray-600">Premium solutions</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6 text-dark-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-dark-purple-900">24/7 Support</h4>
                  <p className="text-sm text-gray-600">Always available</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-6 h-6 text-dark-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-dark-purple-900">Innovation</h4>
                  <p className="text-sm text-gray-600">Cutting-edge tech</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Visual Element */}
          <div className="animate-slide-up">
            {/* Automatically uses about-image.jpg if it exists, otherwise uses gradient design */}
            {aboutImage ? (
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={aboutImage} 
                  alt="NZ Tech Flow Team" 
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="about-visual bg-gradient-to-br from-dark-purple-600 to-dark-purple-800 rounded-2xl p-12 text-center shadow-2xl">
              <div className="mb-6">
                <svg className="w-24 h-24 mx-auto text-white opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">The Numbers</h3>
              <p className="text-white opacity-90 leading-relaxed mb-6">
                We've shipped a lot of projects, worked with some great people, and learned a ton along the way. 
                Here's where we're at:
              </p>
              <div className="mt-8 flex justify-center space-x-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">127</div>
                  <div className="text-sm text-white opacity-80 mt-1">Projects Done</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">89</div>
                  <div className="text-sm text-white opacity-80 mt-1">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">6</div>
                  <div className="text-sm text-white opacity-80 mt-1">Years Strong</div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-white border-opacity-20">
                <p className="text-white opacity-75 text-sm italic">
                  "Build it right, or don't build it at all."
                </p>
              </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

