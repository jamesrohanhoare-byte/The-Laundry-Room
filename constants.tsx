
import React from 'react';
import { WashingMachine, Shirt, Wind, Clock, Sparkles, MapPin } from 'lucide-react';
import { Service, BusinessInfo } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "The Laundry Room",
  address: "Keurboom Road Cnr Keurboom and Belvedere Roads, 64 Belvedere Rd, Claremont, Cape Town, 7708",
  phone: "083 565 1505",
  whatsappLink: "https://wa.me/27835651505",
  googleMapsLink: "https://www.google.com/maps/place/The+Laundry+Room/@-33.9778053,18.4824299,17z/data=!3m1!4b1!4m6!3m5!1s0x1dcc432ebfa7d24f:0x8910acabb28c3d0f!8m2!3d-33.9778053!4d18.4824299!16s%2Fg%2F11btwv5zmp",
  placeId: "ChIJr9Kn767dzB0RDz2MsqutEIk",
  rating: 3.9,
  reviewCount: 21
};

export const SERVICES: Service[] = [
  {
    id: 'wash-fold',
    title: 'Wash & Fold',
    description: 'Perfectly cleaned, dried, and neatly folded laundry returned ready for your cupboard.',
    icon: <WashingMachine className="w-8 h-8 text-blue-600" />,
    whatsappMessage: "Hi, I'm interested in the Wash & Fold service."
  },
  {
    id: 'dry-cleaning',
    title: 'Dry Cleaning',
    description: 'Professional care for your delicate garments, suits, and high-end fabrics.',
    icon: <Shirt className="w-8 h-8 text-blue-600" />,
    whatsappMessage: "Hi, I'd like to book a Dry Cleaning service."
  },
  {
    id: 'express',
    title: 'Express Laundry',
    description: 'In a rush? Get your laundry processed with our priority same-day service.',
    icon: <Clock className="w-8 h-8 text-blue-600" />,
    whatsappMessage: "Hi, I need your Express Laundry service today!"
  },
  {
    id: 'duvet-blankets',
    title: 'Duvets & Blankets',
    description: 'Specialized deep cleaning for bulky items, ensuring they are fresh and hygienic.',
    icon: <Wind className="w-8 h-8 text-blue-600" />,
    whatsappMessage: "Hi, I want to clean my duvets/blankets."
  },
  {
    id: 'ironing',
    title: 'Ironing Only',
    description: 'Sharp, crisp, and wrinkle-free results for your shirts, linens, and trousers.',
    icon: <Sparkles className="w-8 h-8 text-blue-600" />,
    whatsappMessage: "Hi, I'm looking for an Ironing Only service."
  },
  {
    id: 'linen-curtains',
    title: 'Curtains & Linens',
    description: 'Professional cleaning for home textiles to keep your living space sparkling clean.',
    icon: <MapPin className="w-8 h-8 text-blue-600" />,
    whatsappMessage: "Hi, I'd like a quote for Curtain/Linen cleaning."
  }
];

export const MOCK_REVIEWS = [
  {
    id: '1',
    author_name: 'Zaid Philander',
    rating: 5,
    text: "Excellent service and friendly staff. They handle clothes with care and the turnaround time is impressive. Best in Claremont.",
    profile_photo_url: 'https://picsum.photos/seed/zaid/100/100'
  },
  {
    id: '2',
    author_name: 'Tasneem',
    rating: 4,
    text: "Very convenient location. The laundry always comes back fresh and well-folded. A reliable spot for our weekly wash.",
    profile_photo_url: 'https://picsum.photos/seed/tas/100/100'
  },
  {
    id: '3',
    author_name: 'Nazeem Davids',
    rating: 5,
    text: "Efficient and professional. I've used their express service multiple times when in a rush and they've never let me down.",
    profile_photo_url: 'https://picsum.photos/seed/naz/100/100'
  }
];
