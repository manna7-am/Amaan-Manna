import React from 'react';
import { Product } from '../types';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-slate-500 transition-all duration-300 flex flex-col h-full shadow-lg hover:shadow-purple-500/10">
      {/* Image Container */}
      <div className="aspect-[4/5] w-full overflow-hidden relative">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.featured && (
          <div className="absolute top-3 left-3 bg-purple-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md z-10">
            FEATURED
          </div>
        )}
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button className="bg-white text-black px-6 py-2 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 hover:bg-purple-50">
                View Details <ArrowUpRight size={16} />
            </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-slate-100 font-semibold text-lg leading-tight group-hover:text-purple-400 transition-colors">
            {product.title}
          </h3>
          <span className="text-slate-300 font-medium whitespace-nowrap ml-2">
            {product.currency}{product.price.toFixed(2)}
          </span>
        </div>
        <p className="text-slate-400 text-sm line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>
        
        <button className="w-full mt-auto bg-slate-700 hover:bg-slate-600 active:bg-slate-500 text-white py-2.5 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
          <ShoppingBag size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};