import React, { useState } from 'react';
import './Pricing.css';


const Pricing = () => {
  const [activeCategory, setActiveCategory] = useState('web');

  const pricingData = {
    web: {
      title: 'Web Development',
      icon: '🌐',
      packages: [
        {
          name: 'Bronze',
          price: '40,000',
          originalPrice: '50,000',
          features: [
            '4-page website',
            '1 email account',
            'Responsive design',
            'Basic SEO',
            'Free SSL certificate',
            '1 year free hosting'
          ],
          popular: false
        },
        {
          name: 'Silver',
          price: '50,000',
          originalPrice: '65,000',
          features: [
            '10-page website',
            '3 email accounts',
            'Responsive design',
            'Advanced SEO',
            'Free SSL certificate',
            '1 year free hosting',
            'Contact form'
          ],
          popular: true
        },
        {
          name: 'Gold',
          price: '99,000',
          originalPrice: '110,000',
          features: [
            '20-page website',
            '5 email accounts',
            'Responsive design',
            'Premium SEO',
            'Free SSL certificate',
            '1 year free hosting',
            'Contact form',
            'Blog section',
            'Social media integration'
          ],
          popular: false
        },
        {
          name: 'Platinum',
          price: '149,000',
          originalPrice: '160,000',
          features: [
            '30-page website',
            '10 email accounts',
            'Premium responsive design',
            'Advanced SEO',
            'Free SSL certificate',
            '1 year free hosting',
            'Contact form',
            'Blog section',
            'Social media integration',
            'Custom animations',
            'E-commerce ready',
            'Payment gateway integration'
          ],
          popular: false
        }
      ]
    },
    app: {
      title: 'App Development',
      icon: '📱',
      packages: [
        {
          name: 'Bronze',
          price: '40,000',
          originalPrice: '50,000',
          features: [
            'Basic mobile app',
            'iOS or Android',
            'Simple UI/UX',
            'Basic features',
            'App store submission',
            '3 months support'
          ],
          popular: false
        },
        {
          name: 'Silver',
          price: '50,000',
          originalPrice: '65,000',
          features: [
            'Standard mobile app',
            'iOS or Android',
            'Modern UI/UX',
            'Advanced features',
            'App store submission',
            '6 months support',
            'Push notifications'
          ],
          popular: true
        },
        {
          name: 'Gold',
          price: '99,000',
          originalPrice: '110,000',
          features: [
            'Premium mobile app',
            'iOS & Android',
            'Premium UI/UX',
            'Advanced features',
            'App store submission',
            '1 year support',
            'Push notifications',
            'Analytics integration',
            'Backend API'
          ],
          popular: false
        },
        {
          name: 'Platinum',
          price: '149,000',
          originalPrice: '160,000',
          features: [
            'Enterprise mobile app',
            'iOS & Android',
            'Custom UI/UX design',
            'All advanced features',
            'App store submission',
            '1 year support',
            'Push notifications',
            'Analytics integration',
            'Custom backend',
            'Payment integration',
            'Social login',
            'Cloud storage'
          ],
          popular: false
        }
      ]
    },
    uiux: {
      title: 'UI/UX Design',
      icon: '🎨',
      packages: [
        {
          name: 'Bronze',
          price: '40,000',
          originalPrice: '50,000',
          features: [
            'Basic UI design',
            '5 page designs',
            'Color scheme',
            'Typography',
            'Basic wireframes',
            '1 revision'
          ],
          popular: false
        },
        {
          name: 'Silver',
          price: '50,000',
          originalPrice: '65,000',
          features: [
            'Standard UI/UX design',
            '10 page designs',
            'Color scheme',
            'Typography',
            'Detailed wireframes',
            '2 revisions',
            'Prototype'
          ],
          popular: true
        },
        {
          name: 'Gold',
          price: '99,000',
          originalPrice: '110,000',
          features: [
            'Premium UI/UX design',
            '20 page designs',
            'Custom color scheme',
            'Custom typography',
            'Detailed wireframes',
            '3 revisions',
            'Interactive prototype',
            'Design system',
            'Icon set'
          ],
          popular: false
        },
        {
          name: 'Platinum',
          price: '149,000',
          originalPrice: '160,000',
          features: [
            'Enterprise UI/UX design',
            'Unlimited page designs',
            'Custom color scheme',
            'Custom typography',
            'Detailed wireframes',
            'Unlimited revisions',
            'Interactive prototype',
            'Complete design system',
            'Custom icon library',
            'Animation guidelines',
            'User research',
            'Usability testing'
          ],
          popular: false
        }
      ]
    }
  };

  const currentPricing = pricingData[activeCategory];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="pricing" className="pricing-section section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-dark-purple-900 mb-4 break-words">
            Our Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the perfect package for your business needs. All prices in Sri Lankan Rupees (LKR)
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
          {Object.keys(pricingData).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`pricing-category-btn ${
                activeCategory === category ? 'active' : ''
              } px-6 py-3 font-semibold text-base rounded-lg transition-all duration-300`}
            >
              <span className="mr-2 text-xl">{pricingData[category].icon}</span>
              {pricingData[category].title}
            </button>
          ))}
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {currentPricing.packages.map((pkg, index) => (
            <div
              key={pkg.name}
              className={`pricing-card group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 ${
                pkg.popular
                  ? 'border-dark-purple-600 scale-105'
                  : 'border-gray-100'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="popular-badge bg-dark-purple-600 text-white text-center py-1 text-sm font-semibold">
                  Most Popular
                </div>
              )}

              {/* Card Header */}
              <div className="p-6 text-center border-b border-gray-100">
                <h3 className="text-2xl font-bold text-dark-purple-900 mb-2">
                  {pkg.name}
                </h3>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-3xl md:text-4xl font-bold text-dark-purple-600">
                    Rs. {pkg.price}
                  </span>
                </div>
                {pkg.originalPrice && (
                  <p className="text-sm text-gray-500 line-through mt-1">
                    Rs. {pkg.originalPrice}
                  </p>
                )}
              </div>

              {/* Features List */}
              <div className="p-6">
                <ul className="space-y-3">
                  {pkg.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start text-sm text-gray-700"
                    >
                      <svg
                        className="w-5 h-5 text-dark-purple-600 mr-2 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={scrollToContact}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-dark-purple-600 hover:bg-dark-purple-700 text-white'
                      : 'bg-dark-purple-50 hover:bg-dark-purple-100 text-dark-purple-600'
                  } transform hover:scale-105`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center animate-fade-in">
          <p className="text-gray-600 mb-4">
            All packages include free consultation and support
          </p>
          <p className="text-sm text-gray-500">
            * Prices may vary based on specific requirements. Contact us for custom quotes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

