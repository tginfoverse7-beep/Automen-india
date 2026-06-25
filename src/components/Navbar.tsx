import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, ChevronDown, LogIn, LogOut, User as UserIcon, ShieldCheck, ClipboardList } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';

const locations = ['Delhi NCR', 'Noida', 'Gurugram', 'Faridabad', 'Ghaziabad'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLocOpen, setIsLocOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const locationPath = useLocation();
  const { location, setLocation } = useStore();
  const { user, isAdmin, signInWithGoogle, signOut, loading } = useAuth();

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
    <nav className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${isTransparent ? 'bg-transparent border-transparent' : 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-200/50'}`}>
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
            <div className="relative z-[60]">
              <button 
                onClick={() => setIsLocOpen(!isLocOpen)}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg transition-all shadow-sm border ${isDarkForeground ? 'bg-white hover:bg-gray-50 border-gray-200' : 'bg-white/10 hover:bg-white/20 border-white/30 backdrop-blur-md'}`}
              >
                <MapPin className="w-4 h-4 text-yellow-500" />
                <span className={`text-sm font-bold tracking-wide hidden sm:block ${isDarkForeground ? 'text-gray-900' : 'text-white'}`}>{location}</span>
                <span className={`text-sm font-bold tracking-wide sm:hidden ${isDarkForeground ? 'text-gray-900' : 'text-white'}`}>
                  {location.split(' ')[0]}
                </span>
                <ChevronDown className={`w-4 h-4 ${isDarkForeground ? 'text-gray-500' : 'text-gray-200'}`} />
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
          <div className="hidden lg:flex items-center space-x-6 relative z-[60]">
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
            
            {/* User Profile / Login */}
            {!loading && (
              <div className="relative">
                {user ? (
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-yellow-500 overflow-hidden focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
                  >
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || "User"} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
                        <UserIcon className="w-5 h-5" />
                      </div>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={signInWithGoogle}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium text-sm border transition-colors ${isDarkForeground ? 'border-gray-200 text-gray-700 hover:bg-gray-50' : 'border-white/20 text-white hover:bg-white/10'}`}
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Login</span>
                  </button>
                )}

                {/* User Dropdown */}
                {isUserMenuOpen && user && (
                  <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-100 shadow-xl rounded-xl py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900 truncate">{user.displayName || "User"}</p>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{user.email}</p>
                    </div>
                    <Link
                      to="/my-bookings"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center mt-1 font-bold"
                    >
                      <ClipboardList className="w-4 h-4 mr-2 text-yellow-500" />
                      My Bookings
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center mt-1 font-bold"
                      >
                        <ShieldCheck className="w-4 h-4 mr-2 text-yellow-500" />
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        signOut();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center mt-1"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            )}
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
                  locationPath.pathname === link.path
                    ? 'bg-yellow-50 text-yellow-600'
                    : 'text-gray-900 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100 mt-4 px-3 space-y-4">
              <a href="tel:+919876543210" className="flex items-center text-base font-bold text-gray-900 py-2">
                <Phone className="w-5 h-5 mr-3 text-yellow-500" />
                +91 98765 43210
              </a>
              <Link 
                to="/book"
                onClick={closeMenu}
                className="block w-full text-center bg-yellow-500 text-black px-6 py-3 rounded-md font-bold text-base hover:bg-yellow-400 transition-colors"
              >
                Book Service
              </Link>
              
              {/* Mobile Auth */}
              {!loading && (
                <div className="border-t border-gray-100 pt-4 mt-2">
                  {user ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full border border-gray-200 overflow-hidden">
                            {user.photoURL ? (
                              <img src={user.photoURL} alt={user.displayName || "User"} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-500">
                                <UserIcon className="w-5 h-5" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{user.displayName || "User"}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => { signOut(); closeMenu(); }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                        >
                          <LogOut className="w-5 h-5" />
                        </button>
                      </div>
                      <Link
                        to="/my-bookings"
                        onClick={closeMenu}
                        className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-gray-50 text-gray-700 border border-gray-200 rounded-md font-bold text-sm hover:bg-gray-100 transition-colors"
                      >
                        <ClipboardList className="w-5 h-5" />
                        <span>My Bookings</span>
                      </Link>
                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={closeMenu}
                          className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-md font-bold text-sm hover:bg-yellow-100 transition-colors"
                        >
                          <ShieldCheck className="w-5 h-5" />
                          <span>Admin Dashboard</span>
                        </Link>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={() => { signInWithGoogle(); closeMenu(); }}
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-md font-bold text-gray-700 bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors"
                    >
                      <LogIn className="w-5 h-5" />
                      <span>Login with Google</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
