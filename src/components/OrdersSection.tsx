import React, { useState } from 'react';
import { motion } from 'framer-motion';

const OrdersSection: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const orders = [
    { id: 'CMD-2024-0145', date: '15/10/2024', amount: '? 12,450', status: 'En cours', delivery: '20/10/2024', items: 12 },
    { id: 'CMD-2024-0132', date: '12/10/2024', amount: '? 8,900', status: 'Exp?di?e', delivery: '18/10/2024', items: 8 },
    { id: 'CMD-2024-0118', date: '08/10/2024', amount: '? 15,200', status: 'Livr?e', delivery: '14/10/2024', items: 15 },
    { id: 'CMD-2024-0105', date: '05/10/2024', amount: '? 6,300', status: 'En cours', delivery: '22/10/2024', items: 5 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En cours':
        return 'bg-blue-100 text-blue-700';
      case 'Exp?di?e':
        return 'bg-orange-100 text-orange-700';
      case 'Livr?e':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg p-4 lg:p-6"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-6">
        <h3 className="text-lg lg:text-xl font-bold text-gray-800 mb-3 lg:mb-0 flex items-center">
          <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          Commandes en cours
        </h3>
        
        <div className="flex space-x-2">
          {['all', 'En cours', 'Exp?di?e'].map((status) => (
            <motion.button
              key={status}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(status)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {status === 'all' ? 'Tous' : status}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {orders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 cursor-pointer"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-3">
              <div className="mb-2 lg:mb-0">
                <h4 className="font-bold text-gray-800 text-sm lg:text-base">{order.id}</h4>
                <p className="text-xs text-gray-600">Commande du {order.date}</p>
              </div>
              <span className={`px-3 py-1 rounded-lg text-xs font-semibold inline-block ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
              <div>
                <p className="text-xs text-gray-600 mb-1">Montant</p>
                <p className="text-sm font-bold text-gray-800">{order.amount}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Articles</p>
                <p className="text-sm font-bold text-gray-800">{order.items} articles</p>
              </div>
              <div className="col-span-2 lg:col-span-1">
                <p className="text-xs text-gray-600 mb-1">Livraison pr?vue</p>
                <p className="text-sm font-bold text-gray-800">{order.delivery}</p>
              </div>
            </div>

            <div className="flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition"
              >
                D?tails
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-2 bg-white border border-blue-600 text-blue-600 rounded-lg text-xs font-medium hover:bg-blue-50 transition"
              >
                Suivi
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 py-3 border-2 border-dashed border-blue-300 text-blue-600 rounded-xl font-medium hover:bg-blue-50 transition text-sm"
      >
        Voir toutes les commandes ?
      </motion.button>
    </motion.div>
  );
};

export default OrdersSection;
