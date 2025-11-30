import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="animate-fade-in">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-dark-purple-900 mb-6 break-words">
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
            {/* Gradient design with statistics */}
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
          </div>
        </div>

        {/* Client Feedback Section */}
        <div className="mt-20 pt-16 border-t border-gray-200">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-dark-purple-900 mb-4">
              What Our Clients Say
            </h3>
            <p className="text-gray-600">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          {/* Auto-scrolling Testimonials */}
          <div className="testimonials-container overflow-hidden relative">
            <div className="testimonials-track flex gap-6">
              {/* First set of cards */}
              {[
                {
                  name: 'Sarah Johnson',
                  role: 'CEO, TechStart Inc.',
                  feedback: 'Outstanding service! They delivered exactly what we needed on time and within budget. Highly recommended!',
                  rating: 5
                },
                {
                  name: 'Michael Chen',
                  role: 'Founder, Digital Solutions',
                  feedback: 'Professional team with great attention to detail. Our website looks amazing and performs perfectly.',
                  rating: 5
                },
                {
                  name: 'Emily Rodriguez',
                  role: 'Marketing Director, BrandCo',
                  feedback: 'The best web development experience we\'ve had. They truly understand our business needs.',
                  rating: 5
                },
                {
                  name: 'David Thompson',
                  role: 'Owner, Local Business Hub',
                  feedback: 'Fast, reliable, and creative. Our new website has increased our online presence significantly.',
                  rating: 5
                },
                {
                  name: 'Lisa Anderson',
                  role: 'Product Manager, InnovateTech',
                  feedback: 'Excellent communication throughout the project. They made the entire process smooth and easy.',
                  rating: 5
                },
                {
                  name: 'James Wilson',
                  role: 'Director, Global Services',
                  feedback: 'Top-notch quality and professionalism. We\'re extremely happy with the final result.',
                  rating: 5
                }
              ].map((testimonial, index) => (
                <div
                  key={`first-${index}`}
                  className="testimonial-card flex-shrink-0 w-80 bg-white rounded-lg shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-dark-purple-600 to-dark-purple-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-dark-purple-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    "{testimonial.feedback}"
                  </p>
                </div>
              ))}

              {/* Duplicate set for seamless loop */}
              {[
                {
                  name: 'Sarah Johnson',
                  role: 'CEO, TechStart Inc.',
                  feedback: 'Outstanding service! They delivered exactly what we needed on time and within budget. Highly recommended!',
                  rating: 5
                },
                {
                  name: 'Michael Chen',
                  role: 'Founder, Digital Solutions',
                  feedback: 'Professional team with great attention to detail. Our website looks amazing and performs perfectly.',
                  rating: 5
                },
                {
                  name: 'Emily Rodriguez',
                  role: 'Marketing Director, BrandCo',
                  feedback: 'The best web development experience we\'ve had. They truly understand our business needs.',
                  rating: 5
                },
                {
                  name: 'David Thompson',
                  role: 'Owner, Local Business Hub',
                  feedback: 'Fast, reliable, and creative. Our new website has increased our online presence significantly.',
                  rating: 5
                },
                {
                  name: 'Lisa Anderson',
                  role: 'Product Manager, InnovateTech',
                  feedback: 'Excellent communication throughout the project. They made the entire process smooth and easy.',
                  rating: 5
                },
                {
                  name: 'James Wilson',
                  role: 'Director, Global Services',
                  feedback: 'Top-notch quality and professionalism. We\'re extremely happy with the final result.',
                  rating: 5
                }
              ].map((testimonial, index) => (
                <div
                  key={`second-${index}`}
                  className="testimonial-card flex-shrink-0 w-80 bg-white rounded-lg shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-dark-purple-600 to-dark-purple-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-dark-purple-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    "{testimonial.feedback}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

