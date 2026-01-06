
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">Our Expertise</h2>
        <h3 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-6">
          Premium Care for Your Wardrobe
        </h3>
        <p className="text-slate-600 text-lg">
          We offer a comprehensive range of professional laundry services tailored to meet the needs of our Cape Town community.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service) => (
          <div 
            key={service.id} 
            id={service.id}
            className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 scroll-mt-28"
          >
            <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
              <div className="group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
            </div>
            <h4 className="text-xl font-bold text-blue-950 mb-3">{service.title}</h4>
            <p className="text-slate-600 mb-8 leading-relaxed">
              {service.description}
            </p>
            <a
              href={`${BUSINESS_INFO.whatsappLink}?text=${encodeURIComponent(service.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-blue-600 font-bold hover:text-blue-800 transition-colors group/btn"
            >
              <span>Book Service</span>
              <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-blue-900 rounded-[2.5rem] p-10 md:p-16 text-center text-white relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="text-2xl md:text-3xl font-bold mb-6">Need a Custom Cleaning Quote?</h4>
          <p className="text-blue-100 mb-10 text-lg max-w-2xl mx-auto">
            Contact us for bulk orders, corporate laundry, or special requests. We are happy to tailor our services to your specific needs.
          </p>
          <a
            href={BUSINESS_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-white text-blue-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors"
          >
            <span>Message Us Now</span>
            <ArrowRight size={20} />
          </a>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-blue-400/20 rounded-full blur-2xl"></div>
      </div>
    </div>
  );
};

export default Services;
