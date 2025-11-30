import React, { useState } from 'react';
import './Works.css';
// Import images from our work folder
import website1Img from '../../assets/images/our work/website1.png';
import website2Img from '../../assets/images/our work/website2.jpg';
import website3Img from '../../assets/images/our work/website3.jpg';
import website4Img from '../../assets/images/our work/website4.png';
import website5Img from '../../assets/images/our work/website5-.jpg';
import website6Img from '../../assets/images/our work/website6.jpg';
import app1Img from '../../assets/images/our work/app1.jpg';
import app2Img from '../../assets/images/our work/app2.jpg';
import uiUxDesignImg from '../../assets/images/our work/UI-UX.jpg';


const Works = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  // Portfolio items with images from our work folder
  const portfolioItems = [
    {
      id: 1,
      title: 'Project 1',
      category: 'Web Design & Development',
      image: website1Img,
      description: 'Web Design & Development project',
    },
    {
      id: 2,
      title: 'Project 2',
      category: 'Web Design & Development',
      image: website2Img,
      description: 'Web Design & Development project',
    },
    {
      id: 3,
      title: 'Project 3',
      category: 'Web Design & Development',
      image: website3Img,
      description: 'Web Design & Development project',
    },
    {
      id: 4,
      title: 'Project 4',
      category: 'Web Design & Development',
      image: website4Img,
      description: 'Web Design & Development project',
    },
    {
      id: 5,
      title: 'Project 5',
      category: 'Web Design & Development',
      image: website5Img,
      description: 'Web Design & Development project',
    },
    {
      id: 6,
      title: 'Project 6',
      category: 'Web Design & Development',
      image: website6Img,
      description: 'Web Design & Development project',
    },
    {
      id: 7,
      title: 'Project 7',
      category: 'App Development',
      image: app1Img,
      description: 'App Development project',
    },
    {
      id: 8,
      title: 'Project 8',
      category: 'App Development',
      image: app2Img,
      description: 'App Development project',
    },
    {
      id: 9,
      title: 'Project 9',
      category: 'UI/UX Designing',
      image: uiUxDesignImg,
      description: 'UI/UX Designing project',
    },
  ];

  // Get unique categories
  const categories = ['All', ...new Set(portfolioItems.map(item => item.category))];

  // Filter items based on active filter
  const filteredItems = activeFilter === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="works" className="works-section section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-dark-purple-900 mb-4 break-words">
            Work Showcase
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our portfolio of successful projects and creative solutions
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`works-filter-btn ${
                activeFilter === category ? 'active' : ''
              } px-5 md:px-6 py-2 md:py-3 font-semibold text-sm md:text-base rounded-lg transition-all duration-300`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="works-item group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Image Container */}
              <div className="works-image-container relative overflow-hidden bg-gradient-to-br from-dark-purple-100 to-dark-purple-200 h-64">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-6">
                      <svg
                        className="w-16 h-16 mx-auto text-dark-purple-400 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="text-dark-purple-600 text-sm font-medium">
                        Image Placeholder
                      </p>
                      <p className="text-dark-purple-400 text-xs mt-1">
                        Add image to src/assets/images/works/
                      </p>
                    </div>
                  </div>
                )}
                {/* Overlay on Hover */}
                <div className="works-overlay absolute inset-0 bg-dark-purple-900 bg-opacity-0 group-hover:bg-opacity-80 transition-all duration-300 flex items-center justify-center">
                  <button className="works-view-btn opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-white font-semibold px-6 py-3 bg-dark-purple-600 rounded-lg hover:bg-dark-purple-700">
                    View Project
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6">
                <span className="text-xs md:text-sm text-dark-purple-600 font-medium mb-2 block">
                  {item.category}
                </span>
                <h3 className="text-lg md:text-xl font-bold text-dark-purple-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;

