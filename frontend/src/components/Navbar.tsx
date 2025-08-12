import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeTogglerTwo from './common/ThemeTogglerTwo';
import querlio from '../assets/querlio.png';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu automatically on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Features', path: '/#features' },
    { name: 'About', path: '/#about' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full h-20 bg-gradient-to-r from-blue-900 to-cyan-800 shadow-lg rounded-b-[10px] transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="transition-transform duration-200 hover:scale-105">
              <img
                src={querlio}
                alt="querlio"
                width={150}
                height={40}
                className="mx-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.path} 
                    className="font-medium text-blue-100 hover:text-white transition-colors duration-200 relative group"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-200 group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="w-px h-6 bg-cyan-400/50"></div>
            
            <div className="flex items-center space-x-4">
                <Link 
                  to="/signin" 
                  className="px-5 py-2 text-sm font-medium text-white border-2 border-cyan-400/80 rounded-full hover:bg-white/10 hover:border-white transition-all duration-200"
                >
                  Sign In
                </Link>
                <Link 
                  to="/signup/" 
                  className="px-5 py-2 text-sm font-bold text-blue-800 bg-white rounded-full hover:bg-blue-100 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                >
                  Sign Up
                </Link>
            </div>
            <ThemeTogglerTwo/>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-blue-100 hover:bg-blue-600/50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-colors duration-200"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg className={`${isOpen ? 'hidden' : 'block'} h-6 w-6 transition-transform duration-200`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg className={`${isOpen ? 'block' : 'hidden'} h-6 w-6 transition-transform duration-200`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden border-t border-blue-600/50 bg-blue-700 transition-all duration-300 ease-in-out`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
             <a 
               key={link.name} 
               href={link.path} 
               className="block px-3 py-2 rounded-md text-base font-medium text-blue-100 hover:text-white hover:bg-blue-600/50 transition-colors duration-200"
             >
              {link.name}
            </a>
          ))}
        </div>
        <div className="pt-4 pb-4 border-t border-blue-600/50">
            <div className="flex flex-col items-center px-5 space-y-4">
                <Link 
                  to="/signin" 
                  className="w-full text-center px-4 py-3 text-base font-medium text-white border-2 border-cyan-400/80 rounded-full hover:bg-white/10 hover:border-white transition-colors duration-200"
                >
                  Sign In
                </Link>
                <Link 
                  to="/signup/employee" 
                  className="w-full text-center px-4 py-3 text-base font-bold text-blue-800 bg-white rounded-full hover:bg-blue-100 shadow-md transition-colors duration-200"
                >
                  Sign Up
                </Link>
            </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;