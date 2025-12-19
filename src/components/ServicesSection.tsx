import React from 'react';
import { motion } from 'framer-motion';

const ServicesSection: React.FC = () => {
  const services = [
    {
      icon: '🎯',
      title: 'Formation sur mesure',
      description: 'Programmes personnalisés adaptés à vos besoins spécifiques et à vos objectifs professionnels.',
    },
    {
      icon: '💼',
      title: 'Formation en entreprise',
      description: 'Interventions directement dans vos locaux pour former vos équipes efficacement.',
    },
    {
      icon: '📱',
      title: 'E-learning & Distanciel',
      description: 'Plateforme d\'apprentissage en ligne avec suivi personnalisé et contenu interactif.',
    },
    {
      icon: '✅',
      title: 'Certification professionnelle',
      description: 'Validation de vos compétences avec des certifications reconnues par les professionnels.',
    },
    {
      icon: '👥',
      title: 'Coaching individuel',
      description: 'Accompagnement personnalisé pour développer vos compétences et votre carrière.',
    },
    {
      icon: '📊',
      title: 'Bilan de compétences',
      description: 'Évaluation approfondie de vos aptitudes pour définir votre projet professionnel.',
    },
  ];

  return (
    <section
      id="services"
      className="py-20 sm:py-24 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-[#87CEFA]/20 text-[#002D62] rounded-full font-semibold text-sm sm:text-base mb-4"
          >
            Nos Services
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Des solutions adaptées à tous vos besoins
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Une gamme complète de services pour accompagner votre développement professionnel.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-white to-[#87CEFA]/10 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#87CEFA]/20"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className="text-5xl sm:text-6xl mb-4"
              >
                {service.icon}
              </motion.div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#002D62] mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
