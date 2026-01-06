
import React from 'react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Location: React.FC = () => {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS_INFO.address)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden flex flex-col lg:flex-row border border-slate-100">
        {/* Info Side */}
        <div className="p-8 md:p-16 lg:w-1/2">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">Visit Us</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-10">
            Conveniently Located in <span className="text-blue-600">Claremont</span>
          </h3>

          <div className="space-y-8">
            <div className="flex items-start space-x-5">
              <div className="bg-blue-50 p-3 rounded-2xl text-blue-600 shrink-0">
                <MapPin size={28} />
              </div>
              <div>
                <h4 className="font-bold text-blue-950 text-lg mb-1">Address</h4>
                <p className="text-slate-600 leading-relaxed">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-5">
              <div className="bg-blue-50 p-3 rounded-2xl text-blue-600 shrink-0">
                <Clock size={28} />
              </div>
              <div>
                <h4 className="font-bold text-blue-950 text-lg mb-1">Trading Hours</h4>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  <p className="text-slate-600 font-medium">Mon - Fri:</p>
                  <p className="text-slate-800 font-bold">08:00 - 18:00</p>
                  <p className="text-slate-600 font-medium">Saturday:</p>
                  <p className="text-slate-800 font-bold">08:00 - 15:00</p>
                  <p className="text-slate-600 font-medium">Sunday:</p>
                  <p className="text-slate-800 font-bold">Closed</p>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-5">
              <div className="bg-blue-50 p-3 rounded-2xl text-blue-600 shrink-0">
                <Phone size={28} />
              </div>
              <div>
                <h4 className="font-bold text-blue-950 text-lg mb-1">Call / WhatsApp</h4>
                <p className="text-slate-600 leading-relaxed text-xl font-bold text-blue-900">
                  {BUSINESS_INFO.phone}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              <ExternalLink size={20} />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Map Side */}
        <div className="lg:w-1/2 min-h-[450px] bg-slate-100 relative grayscale-[0.3] hover:grayscale-0 transition-all duration-700">
          <iframe
            title="The Laundry Room Claremont Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3308.23232675988!2d18.47721867664539!3d-33.97759552504829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc432ebfa7d24f%3A0x8910acabb28c3d0f!2sThe%20Laundry%20Room!5e0!3m2!1sen!2sza!4v1710345678901!5m2!1sen!2sza"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Location;