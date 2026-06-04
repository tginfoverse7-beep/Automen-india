import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const locations = ['Delhi NCR', 'Noida', 'Gurugram', 'Faridabad', 'Ghaziabad'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLocOpen, setIsLocOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const locationPath = useLocation();
  const { location, setLocation } = useStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDarkHero = ['/', '/services'].includes(locationPath.pathname);
  const isTransparent = !isScrolled && isDarkHero;
  
  // When transparent AND on a dark hero page, text needs to be white.
  // Otherwise (scrolled or on a light page), text is dark.
  const isDarkForeground = !isTransparent;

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
    <nav className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${isTransparent ? 'bg-transparent border-transparent' : 'bg-white/60 backdrop-blur-xl shadow-sm border-b border-gray-200/50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo & Location */}
          <div className="flex flex-shrink-0 items-center">
            <Link to="/" className={`flex items-center text-[28px] font-black tracking-tight mr-4 md:mr-8 transition-colors ${isDarkForeground ? 'text-gray-900' : 'text-white'}`} onClick={closeMenu}>
              <svg width="44" height="24" viewBox="0 0 44 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2 mt-1">
                <g transform="skewX(-20)">
                  <rect x="10" y="0" width="30" height="6" fill="#FFC000"/>
                  <rect x="10" y="9" width="30" height="6" fill="#FFC000"/>
                  <rect x="10" y="18" width="30" height="6" fill="#FFC000"/>
                </g>
              </svg>
              Automen
            </Link>
            
            {/* Location Selector */}
            <div className="relative">
              <button 
                onClick={() => setIsLocOpen(!isLocOpen)}
                className={`flex items-center space-x-1 px-2 py-1.5 rounded-md transition-colors border ${isDarkForeground ? 'hover:bg-gray-50 border-gray-100' : 'hover:bg-white/10 border-white/20'}`}
              >
                <MapPin className="w-4 h-4 text-yellow-500" />
                <span className={`text-sm font-semibold hidden sm:block ${isDarkForeground ? 'text-gray-900' : 'text-white'}`}>{location}</span>
                <span className={`text-sm font-semibold sm:hidden ${isDarkForeground ? 'text-gray-900' : 'text-white'}`}>
                  {location.split(' ')[0]}
                </span>
                <ChevronDown className={`w-4 h-4 ${isDarkForeground ? 'text-gray-500' : 'text-gray-300'}`} />
              </button>
              
              {isLocOpen && (
                <div className="absolute top-12 left-0 w-40 bg-white border border-gray-100 shadow-lg rounded-xl py-2 z-50">
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => { setLocation(loc); setIsLocOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${location === loc ? 'bg-yellow-50 text-yellow-600 font-semibold' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-8">
            {navLinks.map((link) => {
              const isActive = locationPath.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-yellow-500 ${
                    isActive 
                      ? 'text-yellow-500' 
                      : (isDarkForeground ? 'text-gray-900' : 'text-gray-200')
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href="tel:+919876543210" className={`flex items-center text-sm font-bold hover:text-yellow-500 transition-colors ${isDarkForeground ? 'text-gray-900' : 'text-white'}`}>
              <Phone className="w-4 h-4 mr-2" />
              +91 98765 43210
            </a>
            <Link 
              to="/book" 
              className="bg-yellow-500 text-black px-6 py-2.5 rounded-md font-bold text-sm hover:bg-yellow-400 transition-colors shadow-sm"
            >
              Book Service
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden ml-auto">
            <button
              onClick={toggleMenu}
              className={`hover:text-yellow-500 focus:outline-none p-2 transition-colors ${isDarkForeground ? 'text-gray-900' : 'text-white'}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100 shadow-lg">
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
