import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-br from-orange to-blue rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">YY</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-navy text-lg leading-tight">Yin Yang</span>
              <span className="text-xs text-gray-600">Agency</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-orange' : 'text-navy hover:text-orange'
              }`}
            >
              Accueil
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors ${
                isActive('/about') ? 'text-orange' : 'text-navy hover:text-orange'
              }`}
            >
              À propos
            </Link>
            <Link
              to="/services"
              className={`text-sm font-medium transition-colors ${
                isActive('/services') ? 'text-orange' : 'text-navy hover:text-orange'
              }`}
            >
              Services
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors ${
                isActive('/contact') ? 'text-orange' : 'text-navy hover:text-orange'
              }`}
            >
              Contact
            </Link>
            <a
              href="#contact"
              className="bg-orange text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all shadow-md hover:shadow-lg"
            >
              Réserver un appel
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-navy focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`block py-2 text-sm font-medium ${
                isActive('/') ? 'text-orange' : 'text-navy'
              }`}
            >
              Accueil
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className={`block py-2 text-sm font-medium ${
                isActive('/about') ? 'text-orange' : 'text-navy'
              }`}
            >
              À propos
            </Link>
            <Link
              to="/services"
              onClick={() => setIsOpen(false)}
              className={`block py-2 text-sm font-medium ${
                isActive('/services') ? 'text-orange' : 'text-navy'
              }`}
            >
              Services
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={`block py-2 text-sm font-medium ${
                isActive('/contact') ? 'text-orange' : 'text-navy'
              }`}
            >
              Contact
            </Link>
            <a
              href="#contact"
              className="block bg-orange text-white px-6 py-2.5 rounded-full text-sm font-medium text-center"
            >
              Réserver un appel
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
