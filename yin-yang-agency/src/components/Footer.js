import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: Logo and Description */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange to-blue rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">YY</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-white text-base leading-tight">Yin Yang</span>
                <span className="text-xs text-gray-300">Agency</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              Votre partenaire digital en Algérie
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-orange text-sm transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-orange text-sm transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-orange text-sm transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-orange text-sm transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-start">
                <span className="mr-2">📧</span>
                <span>contact@yinyangagency.dz</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">📍</span>
                <span>Alger, Algérie</span>
              </li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-orange transition-colors"
              >
                <span className="text-sm">📷</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-orange transition-colors"
              >
                <span className="text-sm">💼</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-orange transition-colors"
              >
                <span className="text-sm">👥</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Yin Yang Agency. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
