
import React from 'react';
import { MessageCircle, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../constants';

const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-blue-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, 'home')}
              className="flex items-center space-x-2"
            >
              <div className="bg-blue-600 p-2 rounded-lg">
                <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full"></div>
              </div>
              <span className="text-2xl font-extrabold tracking-tight">The Laundry Room</span>
            </a>
            <p className="text-blue-200/60 leading-relaxed">
              Premium laundry and dry cleaning services in Claremont. We pride ourselves on quality, reliability, and community-first service.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="bg-white/10 p-3 rounded-xl hover:bg-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-xl hover:bg-blue-600 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Our Services</h4>
            <ul className="space-y-4">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a 
                    href={`#${service.id}`} 
                    onClick={(e) => handleNavClick(e, service.id)}
                    className="text-blue-200/70 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => handleNavClick(e, 'home')}
                  className="text-blue-200/70 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#reviews" 
                  onClick={(e) => handleNavClick(e, 'reviews')}
                  className="text-blue-200/70 hover:text-white transition-colors"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a 
                  href="#location" 
                  onClick={(e) => handleNavClick(e, 'location')}
                  className="text-blue-200/70 hover:text-white transition-colors"
                >
                  Find Us
                </a>
              </li>
              <li>
                <a 
                  href={BUSINESS_INFO.googleMapsLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-200/70 hover:text-white transition-colors"
                >
                  Get Directions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-3 text-blue-200/70">
                <MapPin size={20} className="shrink-0 text-blue-500" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-blue-200/70">
                <Phone size={20} className="shrink-0 text-blue-500" />
                <span>{BUSINESS_INFO.phone}</span>
              </li>
              <li className="flex items-center space-x-3 text-blue-200/70">
                <Mail size={20} className="shrink-0 text-blue-500" />
                <span>info@thelaundryroom.co.za</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-blue-200/40 text-sm">
          <p>© {new Date().getFullYear()} The Laundry Room. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
