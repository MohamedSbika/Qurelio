import React from 'react';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './Hero.css'; // We'll create this file for custom carousel styles

const Hero: React.FC = () => {
  const images = [
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false, // Hiding default arrows, can create custom ones if needed
    fade: true,
    pauseOnHover: false,
  };

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center text-white">
      {/* Carousel Background */}
      <div className="absolute inset-0 z-0">
        <Slider {...settings}>
          {images.map((image, index) => (
            <div key={index} className="relative h-screen">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${image})` }}
              >
                {/* --- Upgraded Gradient Overlay --- */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Foreground content */}
      <div className="container mx-auto text-center relative z-10 px-4">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Achieve ISO Standards Excellence
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
        >
          Streamline your compliance with our cutting-edge ISO solutions, designed for clarity and efficiency.
        </motion.p>
        <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          {/* --- Buttons now match the Navbar styles --- */}
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3 text-base font-bold text-blue-900 bg-cyan-400 rounded-full hover:bg-cyan-300 shadow-lg hover:shadow-cyan-400/40 transform hover:-translate-y-1 transition-all duration-300"
          >
            Get Started
          </a>
          <a
            href="#features"
            className="w-full sm:w-auto px-8 py-3 text-base font-medium text-white border-2 border-blue-600/80 rounded-full hover:bg-blue-500/20 hover:border-blue-500 transition-all duration-300"
          >
            Learn More
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;