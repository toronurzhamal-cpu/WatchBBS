/**
 * Types and interfaces for Swiss Watch BBS
 */

export interface Watch {
  id: string;
  brand: string;
  model: string;
  reference: string;
  price: number; // in CHF
  image: string;
  description: string;
  specs: {
    movement: string;
    caseMaterial: string;
    diameter: string;
    dialColor: string;
    bracelet: string;
    waterResistance: string;
  };
  featured: boolean;
  gems?: string;
}

export interface Diamond {
  id: string;
  shape: 'Round' | 'Princess' | 'Emerald' | 'Oval' | 'Cushion' | 'Pear';
  carat: number;
  color: 'D' | 'E' | 'F'; // Collection colors
  clarity: 'FL' | 'IF' | 'VVS1' | 'VVS2'; // Very Very Slightly Included / Flawless
  cut: 'Excellent' | 'Ideal';
  polish: 'Excellent';
  symmetry: 'Excellent';
  fluorescence: 'None' | 'Faint';
  certificate: 'GIA' | 'IGI';
  certNumber: string;
  price: number; // in USD
  image: string;
  isBelgian: boolean;
  description: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface Inquiry {
  id: string;
  type: 'watch' | 'diamond' | 'custom' | 'general';
  targetId?: string;
  targetName?: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  message?: string;
  customDetails?: {
    watchId?: string;
    diamondId?: string;
    metalType?: string;
    engraving?: string;
    ringSize?: string;
    estimatedPrice?: number;
  };
  timestamp: string;
  status: 'pending' | 'completed';
}

export interface Currency {
  code: 'CHF' | 'USD' | 'EUR' | 'RUB';
  symbol: string;
  rateToCHF: number; // 1 CHF = X Currency
  rateToUSD: number; // 1 USD = X Currency
}
