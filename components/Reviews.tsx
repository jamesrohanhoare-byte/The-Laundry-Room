
import React from 'react';
import { Star, Quote, StarHalf } from 'lucide-react';
import { MOCK_REVIEWS, BUSINESS_INFO } from '../constants';

const Reviews: React.FC = () => {
  const rating = BUSINESS_INFO.rating || 3.9;
  
  const renderStars = (score: number) => {
    const stars = [];
    const fullStars = Math.floor(score);
    const hasHalfStar = score % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<StarHalf key={i} size={20} className="fill-yellow-400 text-yellow-400" />);
      } else {
        stars.push(<Star key={i} size={20} className="text-slate-200" />);
      }
    }
    return stars;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-3">Customer Feedback</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-blue-950">
            What Our Neighbors <span className="text-blue-600">Say About Us</span>
          </h3>
        </div>
        
        <div className="flex flex-col items-center md:items-end">
          <div className="flex items-center space-x-1 mb-1">
            {renderStars(rating)}
          </div>
          <p className="text-slate-600 font-medium">{rating} / 5.0 Google Rating</p>
          <a 
            href={BUSINESS_INFO.googleMapsLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 text-sm font-bold hover:underline"
          >
            View all {BUSINESS_INFO.reviewCount}+ reviews
          </a>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {MOCK_REVIEWS.map((review) => (
          <div 
            key={review.id} 
            className="bg-slate-50 rounded-3xl p-8 relative flex flex-col h-full hover:bg-blue-50 transition-colors duration-300 border border-transparent hover:border-blue-100"
          >
            <Quote className="absolute top-6 right-8 text-blue-200 w-12 h-12 -z-0" />
            
            <div className="relative z-10">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-200"} 
                  />
                ))}
              </div>
              
              <p className="text-slate-700 italic mb-8 leading-relaxed">
                "{review.text}"
              </p>
              
              <div className="mt-auto flex items-center space-x-4">
                <img 
                  src={review.profile_photo_url} 
                  alt={review.author_name} 
                  className="w-12 h-12 rounded-full border-2 border-white object-cover"
                />
                <div>
                  <h5 className="font-bold text-blue-950 text-sm">{review.author_name}</h5>
                  <p className="text-xs text-slate-500 font-medium">Verified Customer</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <a
          href={BUSINESS_INFO.googleMapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-8 py-3 rounded-full font-bold transition-all"
        >
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Maps_icon_%282020%29.svg" className="w-5 h-5" alt="G" />
          <span>Write a Review on Google</span>
        </a>
      </div>
    </div>
  );
};

export default Reviews;
