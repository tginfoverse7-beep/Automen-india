import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-white/95 backdrop-blur-md fixed w-full z-50 top-0 left-0 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center text-[28px] font-black tracking-tight text-gray-900" onClick={closeMenu}>
              <svg width="44" height="24" viewBox="0 0 44 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2 mt-1">
                <g transform="skewX(-20)">
                  <rect x="10" y="0" width="30" height="6" fill="#FFC000"/>
                  <rect x="10" y="9" width="30" height="6" fill="#FFC000"/>
                  <rect x="10" y="18" width="30" height="6" fill="#FFC000"/>
                </g>
              </svg>
              Automen
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-yellow-500 ${
                  location.pathname === link.path ? 'text-yellow-500' : 'text-gray-900'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="tel:+919876543210" className="flex items-center text-sm font-bold text-gray-900 hover:text-yellow-500 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              +91 98765 43210
            </a>
            <Link 
              to="/book" 
              className="bg-yellow-500 text-black px-6 py-2.5 rounded-md font-bold text-sm hover:bg-yellow-400 transition-colors"
            >
              Book Service
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-900 hover:text-yellow-500 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  location.pathname === link.path
                    ? 'bg-yellow-50 text-yellow-600'
                    : 'text-gray-900 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100 mt-4 px-3">
              <a href="tel:+919876543210" className="flex items-center text-base font-bold text-gray-900 py-2">
                <Phone className="w-5 h-5 mr-3 text-yellow-500" />
                +91 98765 43210
              </a>
              <Link 
                to="/book"
                onClick={closeMenu}
                className="mt-4 block w-full text-center bg-yellow-500 text-black px-6 py-3 rounded-md font-bold text-base hover:bg-yellow-400 transition-colors"
              >
                Book Service
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
