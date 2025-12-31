import { Product, Tab } from './types';

export const SHOP_NAME = "My MT Shop";
export const SHOP_DESCRIPTION = "Curated aesthetics for the modern creator. Shop the look, own the vibe.";
export const AVATAR_URL = "https://picsum.photos/id/64/200/200"; // Specific classy placeholder

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Minimalist Hoodie',
    price: 55.00,
    currency: '$',
    category: Tab.CLOTHING,
    image: 'https://picsum.photos/id/447/400/500',
    description: 'Heavyweight cotton fleece in a relaxed fit. The perfect daily driver.',
    featured: true
  },
  {
    id: '2',
    title: 'Creator Presets Vol. 1',
    price: 29.99,
    currency: '$',
    category: Tab.DIGITAL,
    image: 'https://picsum.photos/id/1/400/500',
    description: '10 Lightroom presets to give your photos that moody, cinematic look.',
    featured: true
  },
  {
    id: '3',
    title: 'Canvas Tote Bag',
    price: 25.00,
    currency: '$',
    category: Tab.CLOTHING,
    image: 'https://picsum.photos/id/535/400/500',
    description: 'Durable canvas tote for your laptop, groceries, or gym gear.'
  },
  {
    id: '4',
    title: 'Mechanical Keyboard 60%',
    price: 120.00,
    currency: '$',
    category: Tab.GEAR,
    image: 'https://picsum.photos/id/366/400/500',
    description: 'Hot-swappable switches with custom PBT keycaps. Thocky sound profile.'
  },
  {
    id: '5',
    title: 'Analog Film Camera',
    price: 250.00,
    currency: '$',
    category: Tab.GEAR,
    image: 'https://picsum.photos/id/250/400/500',
    description: 'Refurbished 35mm point-and-shoot. Capture memories in grain.',
    featured: true
  },
  {
    id: '6',
    title: 'Workflow Notion Template',
    price: 15.00,
    currency: '$',
    category: Tab.DIGITAL,
    image: 'https://picsum.photos/id/180/400/500',
    description: 'Organize your entire life with this comprehensive Notion dashboard.'
  },
  {
    id: '7',
    title: 'Vintage Denim Jacket',
    price: 85.00,
    currency: '$',
    category: Tab.CLOTHING,
    image: 'https://picsum.photos/id/338/400/500',
    description: 'Sourced from vintage markets in Tokyo. One of a kind.'
  },
  {
    id: '8',
    title: 'Desk Mat - Topography',
    price: 35.00,
    currency: '$',
    category: Tab.GEAR,
    image: 'https://picsum.photos/id/20/400/500',
    description: 'Anti-slip rubber base with a smooth micro-texture cloth surface.'
  }
];

export const SOCIAL_LINKS = [
  { name: 'Instagram', url: '#', icon: 'IG' },
  { name: 'Twitter', url: '#', icon: 'TW' },
  { name: 'TikTok', url: '#', icon: 'TT' },
  { name: 'YouTube', url: '#', icon: 'YT' },
];