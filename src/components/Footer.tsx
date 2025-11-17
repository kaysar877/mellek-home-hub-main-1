
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-mellek-dark text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Mellek</h3>
            <p className="text-gray-300 mb-4">
              Your trusted partner for all real estate needs. Buy, sell, consult, and verify with confidence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-mellek-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-mellek-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-mellek-accent transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-mellek-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/buy-sell" className="text-gray-300 hover:text-mellek-accent transition-colors">
                  Buy/Sell
                </Link>
              </li>
              <li>
                <Link to="/consultation" className="text-gray-300 hover:text-mellek-accent transition-colors">
                  Consultation
                </Link>
              </li>
              <li>
                <Link to="/administrative" className="text-gray-300 hover:text-mellek-accent transition-colors">
                  Administrative
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/buy-sell" className="text-gray-300 hover:text-mellek-accent transition-colors">
                  Property Listings
                </Link>
              </li>
              <li>
                <Link to="/consultation" className="text-gray-300 hover:text-mellek-accent transition-colors">
                  Real Estate Consultation
                </Link>
              </li>
              <li>
                <Link to="/administrative" className="text-gray-300 hover:text-mellek-accent transition-colors">
                  Document Verification
                </Link>
              </li>
              <li>
                <Link to="/account" className="text-gray-300 hover:text-mellek-accent transition-colors">
                  Account Management
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 text-mellek-accent shrink-0 mt-1" />
                <span className="text-gray-300">
                  123 Real Estate Boulevard, Property City
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-2 text-mellek-accent" />
                <span className="text-gray-300">+1 (123) 456-7890</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-2 text-mellek-accent" />
                <span className="text-gray-300">contact@mellek.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Mellek Real Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
