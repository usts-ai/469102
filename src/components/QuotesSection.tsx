import React from 'react';
import { motion } from 'framer-motion';

const QuotesSection: React.FC = () => {
  const quotes = [
    { id: 'DEV-2024-0089', date: '16/10/2024', amount: '? 18,750', validity: '15/11/2024', items: 18, probability: 85 },
    { id: 'DEV-2024-0082', date: '14/10/2024', amount: '? 9,450', validity: '13/11/2024', items: 10, probability: 60 },
    { id: 'DEV-2024-0075', date: '10/10/2024', amount: '? 22,100', validity: '09/11/2024', items: 25, probability: 90 },
    { id: 'DEV-2024-0068', date: '07/10/2024', amount: '? 5,800', validity: '06/11/2024', items: 6, probability: 45 },
  ];

  const getProbabilityColor = (prob: number) => {
    if (prob >= 80) return 'bg-green-100 text-green-700';
    if (prob >= 60) return 'bg-yellow-100 text-yellow-700';
    return 'bg-orange-100 text-orange-700';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-2xl shadow-lg p-4 lg:p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg lg:text-xl font-bold text-gray-800 flex items-center">
          <svg className="w-6 h-6 mr-2 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Devis actifs
        </h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium hover:bg-emerald-200 transition"
        >
          Nouveau devis
        </motion.button>
      </div>

      <div className="space-y-3">
        {quotes.map((quote, index) => (
          <motion.div
            key={quote.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: -5 }}
            className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-100 cursor-pointer"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-3">
              <div className="mb-2 lg:mb-0">
                <h4 className="font-bold text-gray-800 text-sm lg:text-base">{quote.id}</h4>
                <p className="text-xs text-gray-600">Cr?? le {quote.date}</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <div className="relative w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${quote.probability}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className={`absolute h-full ${
                        quote.probability >= 80 ? 'bg-green-500' :
                        quote.probability >= 60 ? 'bg-yellow-500' : 'bg-orange-500'
                      }`}
                    />
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getProbabilityColor(quote.probability)}`}>
                    {quote.probability}%
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
              <div>
                <p className="text-xs text-gray-600 mb-1">Montant</p>
                <p className="text-sm font-bold text-gray-800">{quote.amount}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Articles</p>
                <p className="text-sm font-bold text-gray-800">{quote.items} articles</p>
              </div>
              <div className="col-span-2 lg:col-span-1">
                <p className="text-xs text-gray-600 mb-1">Valide jusqu&apos;au</p>
                <p className="text-sm font-bold text-gray-800">{quote.validity}</p>
              </div>
            </div>

            <div className="flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-2 bg-emerald-600 text-white rounded-lg text-xs font-medium hover:bg-emerald-700 transition"
              >
                Convertir
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-2 bg-white border border-emerald-600 text-emerald-600 rounded-lg text-xs font-medium hover:bg-emerald-50 transition"
              >
                Modifier
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 py-3 border-2 border-dashed border-emerald-300 text-emerald-600 rounded-xl font-medium hover:bg-emerald-50 transition text-sm"
      >
        Voir tous les devis ?
      </motion.button>
    </motion.div>
  );
};

export default QuotesSection;
