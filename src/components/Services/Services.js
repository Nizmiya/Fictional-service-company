import React, { useState } from 'react';
import './Services.css';

// Import logos for platform technologies from Service folder
// MOBILE
import androidLogo from '../../assets/images/Service/android-logo.svg';
import iosLogo from '../../assets/images/Service/ios.svg';
import reactNativeLogo from '../../assets/images/Service/react native.svg';
import flutterLogo from '../../assets/images/Service/flutter.svg';
import ionicLogo from '../../assets/images/Service/ionic-icon.svg';
import kotlinLogo from '../../assets/images/Service/kotlin.svg';
import swiftLogo from '../../assets/images/Service/swift.svg';
import objectiveCLogo from '../../assets/images/Service/objc.svg';
import phoneGapLogo from '../../assets/images/Service/phone gap.png';
import xamarinLogo from '../../assets/images/Service/xamarin.svg';
import titaniumLogo from '../../assets/images/Service/titanium.png';

// FRONT END
import angularLogo from '../../assets/images/Service/angular.svg';
import reactLogo from '../../assets/images/Service/reactjs.svg';
import typescriptLogo from '../../assets/images/Service/typescript.svg';
import vueLogo from '../../assets/images/Service/vue.svg';
import wpfLogo from '../../assets/images/Service/wpf.svg';
import html5Logo from '../../assets/images/Service/html-5.svg';

// DATABASE
import mongodbLogo from '../../assets/images/Service/mongodb.svg';
import mysqlLogo from '../../assets/images/Service/mysql-logo.svg';
import mssqlLogo from '../../assets/images/Service/mssql.jpg';
import firebaseLogo from '../../assets/images/Service/firebase.svg';
import realmLogo from '../../assets/images/Service/realm.svg';
import dynamodbLogo from '../../assets/images/Service/dynamodb.svg';
import oracleLogo from '../../assets/images/Service/oracle.svg';
import postgresqlLogo from '../../assets/images/Service/postgresql.svg';
import redisLogo from '../../assets/images/Service/radius.svg';

// BACKEND
import phpLogo from '../../assets/images/Service/php.svg';
import javaLogo from '../../assets/images/Service/java.svg';
import dotnetLogo from '../../assets/images/Service/dotnet.svg';
import nodejsLogo from '../../assets/images/Service/nodejs.svg';
import railsLogo from '../../assets/images/Service/rails.svg';
import pythonLogo from '../../assets/images/Service/python.svg';

// CMS
import drupalLogo from '../../assets/images/Service/drupal.svg';
import joomlaLogo from '../../assets/images/Service/joomla.svg';
import magentoLogo from '../../assets/images/Service/magento.svg';
import shopifyLogo from '../../assets/images/Service/shopify.svg';

// INFRA AND DEVOPS
import awsLogo from '../../assets/images/Service/aws.svg';
import googleCloudLogo from '../../assets/images/Service/google-cloud.svg';
import gradleLogo from '../../assets/images/Service/gradle.svg';
import jenkinsLogo from '../../assets/images/Service/jenkins.svg';
import appiumLogo from '../../assets/images/Service/appium.svg';


const Services = () => {
  // Platform navigation state
  const [activeCategory, setActiveCategory] = useState('MOBILE');

  // Logo mapping object - all available logos from Service folder
  const logoMap = {
    // MOBILE
    'Android': androidLogo,
    'IOS': iosLogo,
    'React Native': reactNativeLogo,
    'Flutter': flutterLogo,
    'Ionic': ionicLogo,
    'Kotlin': kotlinLogo,
    'Swift': swiftLogo,
    'ObjectiveC': objectiveCLogo,
    'Phone Gap': phoneGapLogo,
    'Xamarin': xamarinLogo,
    'Titanium': titaniumLogo,
    // FRONT END
    'Angular Js': angularLogo,
    'React.Js': reactLogo,
    'Typescript': typescriptLogo,
    'Vue': vueLogo,
    'WPF': wpfLogo,
    'HTML5': html5Logo,
    // DATABASE
    'Mongo DB': mongodbLogo,
    'MySQL': mysqlLogo,
    'MsSQL': mssqlLogo,
    'Firebase': firebaseLogo,
    'Realm': realmLogo,
    'DynamoDB': dynamodbLogo,
    'Oracle': oracleLogo,
    'PostgreSQL': postgresqlLogo,
    'Redis': redisLogo,
    // BACKEND
    'PHP': phpLogo,
    'Java': javaLogo,
    '.NET': dotnetLogo,
    'Node.Js': nodejsLogo,
    'Rails': railsLogo,
    'Python': pythonLogo,
    // CMS
    'Drupal': drupalLogo,
    'Joomla': joomlaLogo,
    'Wordpress': null, // Not available in Service folder
    'Magento': magentoLogo,
    'Shopify': shopifyLogo,
    // INFRA AND DEVOPS
    'AWS': awsLogo,
    'Google Cloud': googleCloudLogo,
    'Gradle': gradleLogo,
    'Jenkins': jenkinsLogo,
    'Appium': appiumLogo,
  };

  // Platform technologies data
  const platformTechnologies = {
    MOBILE: [
      { name: 'Android', color: '#3DDC84', logo: logoMap['Android'] },
      { name: 'IOS', color: '#000000', logo: logoMap['IOS'] },
      { name: 'React Native', color: '#61DAFB', logo: logoMap['React Native'] },
      { name: 'Flutter', color: '#02569B', logo: logoMap['Flutter'] },
      { name: 'Ionic', color: '#3880FF', logo: logoMap['Ionic'] },
      { name: 'Kotlin', color: '#7F52FF', logo: logoMap['Kotlin'] },
      { name: 'Swift', color: '#FA7343', logo: logoMap['Swift'] },
      { name: 'ObjectiveC', color: '#4381AF', logo: logoMap['ObjectiveC'] },
      { name: 'Titanium', color: '#A0A0A0', logo: logoMap['Titanium'] },
      { name: 'Phone Gap', color: '#E8E8E8', logo: logoMap['Phone Gap'] },
      { name: 'Xamarin', color: '#3498DB', logo: logoMap['Xamarin'] },
    ],
    'FRONT END': [
      { name: 'Angular Js', color: '#DD0031', logo: logoMap['Angular Js'] },
      { name: 'React.Js', color: '#61DAFB', logo: logoMap['React.Js'] },
      { name: 'Typescript', color: '#3178C6', logo: logoMap['Typescript'] },
      { name: 'Vue', color: '#4FC08D', logo: logoMap['Vue'] },
      { name: 'WPF', color: '#008AD7', logo: logoMap['WPF'] },
      { name: 'HTML5', color: '#E34F26', logo: logoMap['HTML5'] },
    ],
    DATABASE: [
      { name: 'Mongo DB', color: '#47A248', logo: logoMap['Mongo DB'] },
      { name: 'MySQL', color: '#4479A1', logo: logoMap['MySQL'] },
      { name: 'MsSQL', color: '#CC2927', logo: logoMap['MsSQL'] },
      { name: 'Firebase', color: '#FFCA28', logo: logoMap['Firebase'] },
      { name: 'Realm', color: '#39477F', logo: logoMap['Realm'] },
      { name: 'DynamoDB', color: '#4053D6', logo: logoMap['DynamoDB'] },
      { name: 'Oracle', color: '#F80000', logo: logoMap['Oracle'] },
      { name: 'PostgreSQL', color: '#336791', logo: logoMap['PostgreSQL'] },
      { name: 'Redis', color: '#DC382D', logo: logoMap['Redis'] },
    ],
    BACKEND: [
      { name: 'PHP', color: '#777BB4', logo: logoMap['PHP'] },
      { name: 'Java', color: '#ED8B00', logo: logoMap['Java'] },
      { name: '.NET', color: '#512BD4', logo: logoMap['.NET'] },
      { name: 'Node.Js', color: '#339933', logo: logoMap['Node.Js'] },
      { name: 'Rails', color: '#CC0000', logo: logoMap['Rails'] },
      { name: 'Python', color: '#3776AB', logo: logoMap['Python'] },
    ],
    CMS: [
      { name: 'Drupal', color: '#0678BE', logo: logoMap['Drupal'] },
      { name: 'Joomla', color: '#5091CD', logo: logoMap['Joomla'] },
      { name: 'Wordpress', color: '#21759B', logo: logoMap['Wordpress'] },
      { name: 'Magento', color: '#EE672F', logo: logoMap['Magento'] },
      { name: 'Shopify', color: '#95BF47', logo: logoMap['Shopify'] },
    ],
    'Infra and DevOps': [
      { name: 'AWS', color: '#FF9900', logo: logoMap['AWS'] },
      { name: 'Google Cloud', color: '#4285F4', logo: logoMap['Google Cloud'] },
      { name: 'Gradle', color: '#02303A', logo: logoMap['Gradle'] },
      { name: 'Jenkins', color: '#D24939', logo: logoMap['Jenkins'] },
      { name: 'Appium', color: '#EA5906', logo: logoMap['Appium'] },
    ],
  };

  // Services data - 8 services
  const services = [
    {
      id: 1,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: 'Web Development',
      description: 'Custom web solutions built with modern technologies. Fast, secure, and scalable.',
    },
    {
      id: 2,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Mobile Apps',
      description: 'iOS and Android apps that feel smooth and perform perfectly.',
    },
    {
      id: 3,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      title: 'Digital Marketing',
      description: 'SEO, social media, and content strategy to boost your online presence.',
    },
    {
      id: 4,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      title: 'UI/UX Design',
      description: 'Beautiful and functional interfaces that users love to interact with.',
    },
    {
      id: 5,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Cloud Services',
      description: 'Secure cloud infrastructure and hosting solutions for your business.',
    },
    {
      id: 6,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Data Analytics',
      description: 'Turn your data into actionable insights and drive better decisions.',
    },
    {
      id: 7,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: 'Security Solutions',
      description: 'Protect your business with comprehensive cybersecurity services.',
    },
    {
      id: 8,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: 'IT Consulting',
      description: 'Expert guidance to optimize your technology strategy and operations.',
    },
  ];

  return (
    <section id="services" className="services-section section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-dark-purple-900 mb-4 break-words">
            What We're Good At
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here's the stuff we actually enjoy doing. If your project fits, let's chat.
          </p>
        </div>

        {/* Services Grid - 8 services, smaller cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="service-card bg-white rounded-lg p-5 md:p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Icon */}
              <div className="service-icon mb-4 text-dark-purple-600">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-base md:text-lg font-bold text-dark-purple-900 mb-2">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {service.description}
              </p>

              {/* Hover Effect Indicator */}
              <div className="mt-4 h-1 w-0 bg-gradient-to-r from-dark-purple-600 to-dark-purple-400 transition-all duration-300 service-card-indicator"></div>
            </div>
          ))}
        </div>

        {/* Platform Navigation Section */}
        <div className="mt-20 pt-16 border-t border-gray-200">
          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-dark-purple-900 mb-12 text-center break-words">
            BUILD YOUR APPS FOR ANY PLATFORM
          </h2>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8 px-2">
            {Object.keys(platformTechnologies).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`platform-nav-btn ${
                  activeCategory === category ? 'active' : ''
                } px-4 md:px-6 py-2 md:py-3 font-semibold text-sm md:text-base transition-all duration-300`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Divider Line */}
          <div className="w-full h-px bg-gray-300 mb-8"></div>

          {/* Technology Display */}
          <div className="platform-tech-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8 px-2">
            {platformTechnologies[activeCategory].map((tech, index) => (
              <div
                key={tech.name}
                className="platform-tech-item flex flex-col items-center justify-center p-4 hover:transform hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Tech Logo */}
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg mb-3 flex items-center justify-center bg-white shadow-md p-2 border border-gray-100">
                  {tech.logo ? (
                    <img
                      src={tech.logo}
                      alt={tech.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div
                      className="w-full h-full rounded-lg flex items-center justify-center text-white font-bold text-lg md:text-xl"
                      style={{
                        background: `linear-gradient(135deg, ${tech.color} 0%, ${tech.color}dd 100%)`,
                      }}
                    >
                      {tech.name.charAt(0)}
                    </div>
                  )}
                </div>
                {/* Tech Name */}
                <p className="text-xs md:text-sm text-center text-gray-700 font-medium">
                  {tech.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

