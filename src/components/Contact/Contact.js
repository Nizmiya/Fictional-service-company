import React, { useState, useEffect, useRef } from 'react';
import './Contact.css';
import contactImage from '../../assets/images/contactus/contact-us.jpg';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const timeoutRef = useRef(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Simulate form submission (no backend)
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      timeoutRef.current = setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          message: '',
        });
      }, 3000);
    }
  };

  return (
    <section id="contact" className="contact-section section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-dark-purple-900 mb-4 break-words">
            Let's Start a Conversation
          </h2>
          <p className="text-lg text-gray-600">
            Got a project in mind? Drop us a line. We usually respond within 24 hours (we're human, after all).
          </p>
        </div>

        {/* Three Column Layout: Image Left, Cards Middle, Form Right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 items-start">
          {/* Left Side - Contact Image */}
          <div className="contact-image-container animate-fade-in">
            <div className="contact-image-wrapper rounded-lg overflow-hidden shadow-xl">
              <img
                src={contactImage}
                alt="Contact Us"
                className="contact-image w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Middle - Contact Information Cards */}
          <div className="contact-info-cards flex flex-col justify-center space-y-3">
            <div className="contact-transparent-card rounded-xl p-4 flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-dark-purple-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-dark-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-dark-purple-900 mb-1 text-sm">Email</h4>
                <p className="text-gray-600 text-xs">hello@nztechflow.com</p>
              </div>
            </div>

            <div className="contact-transparent-card rounded-xl p-4 flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-dark-purple-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-dark-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-dark-purple-900 mb-1 text-sm">Call Us</h4>
                <p className="text-gray-600 text-xs">+94 11 234 5678</p>
              </div>
            </div>

            <div className="contact-transparent-card rounded-xl p-4 flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-dark-purple-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-dark-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-dark-purple-900 mb-1 text-sm">Office</h4>
                <p className="text-gray-600 text-xs">Colombo, Sri Lanka</p>
              </div>
            </div>

            <div className="contact-transparent-card rounded-xl p-4 flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-dark-purple-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-dark-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-dark-purple-900 mb-1 text-sm">Address</h4>
                <p className="text-gray-600 text-xs">123 Business Street,<br />Colombo 05,<br />Sri Lanka</p>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="animate-slide-up">
            <div className="bg-white rounded-2xl shadow-xl p-5 md:p-6 contact-form-container">
            {isSubmitted ? (
              // Success Message
              <div className="text-center py-12">
                <div className="mb-6">
                  <svg
                    className="w-20 h-20 mx-auto text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-dark-purple-900 mb-2">
                  Got it! 🎉
                </h3>
                <p className="text-gray-600">
                  We received your message. Someone from our team will reach out within 24 hours. 
                  In the meantime, grab a coffee and relax.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold text-dark-purple-900 mb-1.5"
                  >
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-3 py-2.5 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all duration-300 text-sm ${
                      errors.name
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:border-dark-purple-600 focus:ring-dark-purple-600'
                    }`}
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-dark-purple-900 mb-1.5"
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-3 py-2.5 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all duration-300 text-sm ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:border-dark-purple-600 focus:ring-dark-purple-600'
                    }`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-dark-purple-900 mb-1.5"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full px-3 py-2.5 rounded-lg border-2 focus:outline-none focus:ring-2 transition-all duration-300 resize-none text-sm ${
                      errors.message
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:border-dark-purple-600 focus:ring-dark-purple-600'
                    }`}
                    placeholder="Tell us about your project or inquiry..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="btn-primary w-full text-base py-3"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

