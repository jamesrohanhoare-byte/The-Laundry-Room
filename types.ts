
// Import React to resolve 'Cannot find namespace React' error when using React.ReactNode
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  whatsappMessage: string;
}

export interface Review {
  id: string;
  author_name: string;
  rating: number;
  text: string;
  profile_photo_url: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  phone: string;
  whatsappLink: string;
  googleMapsLink: string;
  placeId?: string;
  rating?: number;
  reviewCount?: number;
}
