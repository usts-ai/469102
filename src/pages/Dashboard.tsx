import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ClientInfo from '../components/ClientInfo';
import OrdersSection from '../components/OrdersSection';
import QuotesSection from '../components/QuotesSection';
import StockSearch from '../components/StockSearch';
import CampaignSection from '../components/CampaignSection';
import StatsCards from '../components/StatsCards';

const Dashboard: React.FC = () => {
  const [callActive, setCallActive] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCallActive(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="container mx-auto px-4 py-6 lg:py-8 mt-20">
        <AnimatePresence mode="wait">
          {callActive && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="mb-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-3 rounded-xl shadow-lg flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-3 h-3 bg-white rounded-full"
                />
                <div>
                  <p className="font-semibold text-sm lg:text-base">Appel en cours</p>
                  <p className="text-xs lg:text-sm opacity-90">Client : Entreprise Durand SA - +33 1 23 45 67 89</p>
                </div>
              </div>
              <button
                onClick={() => setCallActive(false)}
                className="px-3 py-1 lg:px-4 lg:py-2 bg-white text-green-600 rounded-lg font-medium text-xs lg:text-sm hover:bg-gray-100 transition"
              >
                Terminer
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <StatsCards />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
          <div className="xl:col-span-2">
            <ClientInfo />
          </div>
          <div>
            <StockSearch />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
          <OrdersSection />
          <QuotesSection />
        </div>

        <CampaignSection />
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
