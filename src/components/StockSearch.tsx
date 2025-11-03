import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StockSearch: React.FC = () => {
  const [searchCode, setSearchCode] = useState('');
  const [searchResult, setSearchResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const mockStock = {
    'ART-001': { name: 'Ordinateur portable Dell XPS 15', quantity: 45, location: 'Entrep?t A - All?e 3', price: '? 1,299', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400' },
    'ART-002': { name: '?cran Samsung 27 pouces', quantity: 120, location: 'Entrep?t B - All?e 1', price: '? 349', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400' },
    'ART-003': { name: 'Clavier m?canique Logitech', quantity: 87, location: 'Entrep?t A - All?e 5', price: '? 89', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400' },
  };

  const handleSearch = () => {
    if (!searchCode.trim()) return;
    
    setLoading(true);
    setTimeout(() => {
      const result = mockStock[searchCode as keyof typeof mockStock];
      setSearchResult(result || 'not_found');
      setLoading(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white rounded-2xl shadow-lg p-4 lg:p-6 h-full"
    >
      <h3 className="text-lg lg:text-xl font-bold text-gray-800 mb-4 flex items-center">
        <svg className="w-6 h-6 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        Consultation Stock
      </h3>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Code article
        </label>
        <div className="flex space-x-2">
          <input
            type="text"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ex: ART-001, ART-002..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSearch}
            className="px-4 lg:px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium shadow-md hover:shadow-lg transition text-sm"
          >
            {loading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            ) : (
              'Rechercher'
            )}
          </motion.button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {searchResult && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-4"
          >
            {searchResult === 'not_found' ? (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-center">
                <svg className="w-12 h-12 mx-auto text-red-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-red-700 font-medium">Article non trouv?</p>
                <p className="text-sm text-red-600 mt-1">V?rifiez le code article</p>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                <div className="flex items-start space-x-4 mb-4">
                  <img
                    src={searchResult.image}
                    alt={searchResult.name}
                    className="w-20 h-20 rounded-lg object-cover shadow-md"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800 mb-1 text-sm lg:text-base">{searchResult.name}</h4>
                    <p className="text-xl lg:text-2xl font-bold text-purple-600">{searchResult.price}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <p className="text-xs text-gray-600 mb-1">Quantit? disponible</p>
                    <p className="text-lg lg:text-xl font-bold text-emerald-600">{searchResult.quantity}</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <p className="text-xs text-gray-600 mb-1">Emplacement</p>
                    <p className="text-xs lg:text-sm font-medium text-gray-800">{searchResult.location}</p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium text-sm shadow-md hover:shadow-lg transition"
                >
                  Ajouter au panier
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {!searchResult && (
        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <p className="text-sm text-gray-600 mb-3 font-medium">Codes articles disponibles :</p>
          <div className="flex flex-wrap gap-2">
            {Object.keys(mockStock).map((code) => (
              <motion.button
                key={code}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchCode(code)}
                className="px-3 py-1 bg-white border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:border-purple-500 hover:text-purple-600 transition"
              >
                {code}
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default StockSearch;
