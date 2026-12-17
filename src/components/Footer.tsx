import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Hospital Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-navy-600 to-navy-800 rounded-xl flex items-center justify-center shadow-soft">
                <span className="text-white font-bold text-2xl">E</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Excel Hospital</h3>
                <p className="text-xs text-gray-400">& Laser Eye Center</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Providing exceptional healthcare services with compassion, expertise, and cutting-edge technology.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Clock size={16} className="text-teal-400" />
              <span>24/7 Emergency Care</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="/" className="text-gray-400 hover:text-teal-400 transition-colors duration-200">Home</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-teal-400 transition-colors duration-200">About Us</a></li>
              <li><a href="/departments" className="text-gray-400 hover:text-teal-400 transition-colors duration-200">Departments</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-teal-400 transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Departments</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="/eye-services" className="text-gray-400 hover:text-teal-400 transition-colors duration-200">Eye & Laser Services</a></li>
              <li><a href="/gynecology" className="text-gray-400 hover:text-teal-400 transition-colors duration-200">Gynecology</a></li>
              <li><a href="/infertility" className="text-gray-400 hover:text-teal-400 transition-colors duration-200">Infertility Specialist</a></li>
              <li><a href="/pharmacy" className="text-gray-400 hover:text-teal-400 transition-colors duration-200">Pharmacy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-teal-400 flex-shrink-0" />
                <span className="text-gray-400">Hospital Address, City, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-teal-400 flex-shrink-0" />
                <span className="text-gray-400">+92 XXX XXXXXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-teal-400 flex-shrink-0" />
                <span className="text-gray-400">info@excelhospital.com</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center text-gray-400 hover:bg-teal-600 hover:text-white transition-all duration-200">
                <span className="text-xs font-medium">FB</span>
              </a>
              <a href="#" className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center text-gray-400 hover:bg-teal-600 hover:text-white transition-all duration-200">
                <span className="text-xs font-medium">TW</span>
              </a>
              <a href="#" className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center text-gray-400 hover:bg-teal-600 hover:text-white transition-all duration-200">
                <span className="text-xs font-medium">IG</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Excel Hospital & Laser Eye Center. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-teal-400 transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-teal-400 transition-colors duration-200">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
