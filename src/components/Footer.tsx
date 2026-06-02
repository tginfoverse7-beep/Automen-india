import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center text-[28px] font-black tracking-tight text-white mb-4">
              <svg width="44" height="24" viewBox="0 0 44 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2 mt-1">
                <g transform="skewX(-20)">
                  <rect x="10" y="0" width="30" height="6" fill="#FFC000"/>
                  <rect x="10" y="9" width="30" height="6" fill="#FFC000"/>
                  <rect x="10" y="18" width="30" height="6" fill="#FFC000"/>
                </g>
              </svg>
              Automen
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Expert repair, maintenance & detailing for luxury cars across Delhi NCR. Experience premium car care at your doorstep.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-yellow-500 hover:bg-gray-700 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-yellow-500 hover:bg-gray-700 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-yellow-500 hover:bg-gray-700 transition">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm text-gray-400 hover:text-yellow-500 transition">Home</Link></li>
              <li><Link to="/about" className="text-sm text-gray-400 hover:text-yellow-500 transition">About Us</Link></li>
              <li><Link to="/services" className="text-sm text-gray-400 hover:text-yellow-500 transition">Our Services</Link></li>
              <li><Link to="/blogs" className="text-sm text-gray-400 hover:text-yellow-500 transition">Blogs</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-yellow-500 transition">Contact Us</Link></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-yellow-500 transition">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Our Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-sm text-gray-400 hover:text-yellow-500 transition">Door Step Maintenance</Link></li>
              <li><Link to="/services" className="text-sm text-gray-400 hover:text-yellow-500 transition">Engine Rebuilds</Link></li>
              <li><Link to="/services" className="text-sm text-gray-400 hover:text-yellow-500 transition">Premium Detailing</Link></li>
              <li><Link to="/services" className="text-sm text-gray-400 hover:text-yellow-500 transition">Body Shop</Link></li>
              <li><Link to="/services" className="text-sm text-gray-400 hover:text-yellow-500 transition">Insurance Claims</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">123 Luxury Avenue, Sector 50, Gurugram, Delhi NCR 122018</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0" />
                <span className="text-sm text-gray-400">service@automenindia.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Automen India. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Designed for Luxury.
          </p>
        </div>
      </div>
    </footer>
  );
}
