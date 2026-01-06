
import React from 'react';
import { MessageCircle, MapPin, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS_INFO.address)}`;
  const rating = BUSINESS_INFO.rating || 3.9;

  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-sky-100">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-sky-200/40 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-blue-100 px-3 py-1 rounded-full text-blue-700 text-sm font-bold animate-fade-in">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-ping"></span>
              <span>Premium Laundry Services in Claremont</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-blue-950 leading-tight">
              Laundry Made <span className="text-blue-600">Effortless</span>, Quality Guaranteed.
            </h1>
            
            <p className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0">
              Experience the freshest laundry in Cape Town. We take the hassle out of washing so you can focus on what matters most. Quality care for every garment.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center space-x-2 shadow-lg shadow-green-200 transition-all hover:-translate-y-1"
              >
                <MessageCircle size={24} />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center space-x-2 border border-slate-200 transition-all"
              >
                <MapPin size={24} className="text-blue-600" />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              {['Same-Day Service', 'Professional Care', 'Eco-Friendly'].map((feature) => (
                <div key={feature} className="flex items-center space-x-2 text-slate-600 text-sm font-medium">
                  <CheckCircle size={18} className="text-blue-600" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://picsum.photos/seed/laundryroom/800/1000" 
                alt="Laundry Room Interior" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-4 animate-bounce-slow">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-blue-600">{rating}★</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Trusted in Claremont</p>
                  <p className="text-xs text-slate-500">Based on Google Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
