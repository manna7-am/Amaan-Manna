import React, { useState, useMemo } from 'react';
import { PRODUCTS, SOCIAL_LINKS, AVATAR_URL, SHOP_NAME, SHOP_DESCRIPTION } from './constants';
import { Tab } from './types';
import { ProductCard } from './components/ProductCard';
import { AIChatBot } from './components/AIChatBot';
import { Search, Instagram, Twitter, Youtube, Link as LinkIcon } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.ALL);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter products based on active tab and search query
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesTab = activeTab === Tab.ALL || product.category === activeTab;
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'Instagram': return <Instagram size={20} />;
      case 'Twitter': return <Twitter size={20} />;
      case 'YouTube': return <Youtube size={20} />;
      default: return <LinkIcon size={20} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-20">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-purple-900/20 rounded-full blur-3xl"></div>
        <div className="absolute top-[20%] left-[-10%] w-72 h-72 bg-blue-900/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Section */}
        <header className="pt-12 pb-8 flex flex-col items-center text-center">
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-400">
              <img 
                src={AVATAR_URL} 
                alt={SHOP_NAME} 
                className="w-full h-full rounded-full object-cover border-4 border-slate-950"
              />
            </div>
            <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-4 border-slate-950"></div>
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">{SHOP_NAME}</h1>
          <p className="text-slate-400 max-w-md mb-6 leading-relaxed">
            {SHOP_DESCRIPTION}
          </p>

          {/* Social Links */}
          <div className="flex gap-4 mb-8">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-slate-700 hover:text-white hover:scale-110 transition-all duration-300 border border-slate-700"
                aria-label={link.name}
              >
                {getSocialIcon(link.name)}
              </a>
            ))}
          </div>
        </header>

        {/* Search and Filters */}
        <div className="sticky top-4 z-30 bg-slate-950/80 backdrop-blur-lg rounded-2xl p-2 mb-8 border border-slate-800 shadow-xl">
          <div className="flex flex-col sm:flex-row gap-4">
            
            {/* Search Bar */}
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 text-white rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 border border-slate-800"
              />
            </div>

            {/* Tab Navigation */}
            <div className="flex overflow-x-auto pb-1 sm:pb-0 gap-2 scrollbar-hide">
              {Object.values(Tab).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 rounded-xl font-medium text-sm whitespace-nowrap transition-all duration-200 ${
                    activeTab === tab
                      ? 'bg-slate-100 text-slate-900 shadow-md'
                      : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-block p-4 rounded-full bg-slate-800 mb-4">
              <Search className="w-8 h-8 text-slate-500" />
            </div>
            <h3 className="text-xl font-medium text-white mb-2">No products found</h3>
            <p className="text-slate-400">Try adjusting your search or category.</p>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-20 border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {SHOP_NAME}. All rights reserved.</p>
          <div className="mt-2 flex justify-center gap-4">
            <a href="#" className="hover:text-slate-300">Terms</a>
            <a href="#" className="hover:text-slate-300">Privacy</a>
            <a href="#" className="hover:text-slate-300">Shipping</a>
          </div>
        </footer>

      </div>

      {/* AI Assistant Widget */}
      <AIChatBot />
    </div>
  );
};

export default App;