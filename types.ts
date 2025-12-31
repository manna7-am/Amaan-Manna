export interface Product {
  id: string;
  title: string;
  price: number;
  currency: string;
  category: string;
  image: string;
  description: string;
  featured?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum Tab {
  ALL = 'All',
  CLOTHING = 'Clothing',
  DIGITAL = 'Digital',
  GEAR = 'Gear'
}