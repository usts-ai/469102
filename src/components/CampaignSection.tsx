import React from 'react';
import { motion } from 'framer-motion';

const CampaignSection: React.FC = () => {
  const campaigns = [
    {
      title: 'Promotion Automne 2024',
      description: 'Remise de 20% sur toute la gamme bureautique jusqu\'au 31 octobre',
      type: 'Promotion',
      discount: '20%',
      validUntil: '31/10/2024',
      image: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=600',
      color: 'from-orange-500 to-red-600',
    },
    {
      title: 'Pack Entreprise Premium',
      description: 'Offre sp?ciale sur nos solutions d\'?quipement complet pour entreprises',
      type: 'Offre sp?ciale',
      discount: '15%',
      validUntil: '15/11/2024',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Programme Fid?lit?+',
      description: 'Cumulez des points sur vos achats et b?n?ficiez d\'avantages exclusifs',
      type: 'Fid?lit?',
      discount: 'Points',
      validUntil: 'Permanent',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=600',
      color: 'from-purple-500 to-pink-600',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white rounded-2xl shadow-lg p-4 lg:p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg lg:text-xl font-bold text-gray-800 flex items-center">
          <svg className="w-6 h-6 mr-2 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
          Campagnes Marketing Actives
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {campaigns.map((campaign, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.03, y: -5 }}
            className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
          >
            <div className="absolute inset-0">
              <img
                src={campaign.image}
                alt={campaign.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${campaign.color} opacity-90 group-hover:opacity-95 transition-opacity`} />
            </div>

            <div className="relative p-6 h-full flex flex-col justify-between min-h-[280px]">
              <div>
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs font-semibold mb-3">
                  {campaign.type}
                </span>
                
                <h4 className="text-xl font-bold text-white mb-2">
                  {campaign.title}
                </h4>
                
                <p className="text-white/90 text-sm mb-4">
                  {campaign.description}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                    <p className="text-xs text-white/80 mb-1">Avantage</p>
                    <p className="text-2xl font-bold text-white">{campaign.discount}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/80 mb-1">Valide jusqu&apos;au</p>
                    <p className="text-sm font-semibold text-white">{campaign.validUntil}</p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-white text-gray-800 rounded-xl font-bold hover:bg-gray-100 transition shadow-lg"
                >
                  En savoir plus
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
          <div className="mb-4 lg:mb-0">
            <h4 className="font-bold text-gray-800 mb-1">Suggestion personnalis?e</h4>
            <p className="text-sm text-gray-600">
              Bas?e sur l&apos;historique d&apos;achats, nous recommandons la campagne &quot;Pack Entreprise Premium&quot;
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition whitespace-nowrap"
          >
            Proposer au client
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CampaignSection;
