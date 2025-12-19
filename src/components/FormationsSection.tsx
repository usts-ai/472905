import React from 'react';
import { motion } from 'framer-motion';

const FormationsSection: React.FC = () => {
  const formations = [
    {
      id: 1,
      title: 'Formation Management & Leadership',
      category: 'Management',
      duration: '5 jours',
      level: 'Avancé',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
      description: 'Développez vos compétences managériales et votre leadership pour diriger efficacement vos équipes.',
    },
    {
      id: 2,
      title: 'Digital Marketing & Communication',
      category: 'Marketing',
      duration: '3 jours',
      level: 'Intermédiaire',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      description: 'Maîtrisez les outils du marketing digital et les stratégies de communication modernes.',
    },
    {
      id: 3,
      title: 'Développement Web Full Stack',
      category: 'Informatique',
      duration: '10 jours',
      level: 'Débutant',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop',
      description: 'Apprenez à créer des applications web complètes avec les technologies les plus récentes.',
    },
    {
      id: 4,
      title: 'Comptabilité & Finance',
      category: 'Finance',
      duration: '4 jours',
      level: 'Intermédiaire',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop',
      description: 'Acquérez les compétences essentielles en comptabilité et gestion financière.',
    },
    {
      id: 5,
      title: 'Ressources Humaines',
      category: 'RH',
      duration: '6 jours',
      level: 'Avancé',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop',
      description: 'Formation complète sur la gestion des ressources humaines et le recrutement.',
    },
    {
      id: 6,
      title: 'Design Graphique & UX/UI',
      category: 'Design',
      duration: '7 jours',
      level: 'Débutant',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
      description: 'Créez des interfaces utilisateur attrayantes et des designs graphiques professionnels.',
    },
  ];

  return (
    <section
      id="formations"
      className="py-20 sm:py-24 bg-gradient-to-b from-white to-[#87CEFA]/10"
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
            className="inline-block px-4 py-2 bg-[#66BB6A]/20 text-[#66BB6A] rounded-full font-semibold text-sm sm:text-base mb-4"
          >
            Nos Formations
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Choisissez votre parcours de formation
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des programmes adaptés à tous les niveaux, conçus par des experts pour votre réussite professionnelle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {formations.map((formation, index) => (
            <motion.div
              key={formation.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <motion.img
                  src={formation.image}
                  alt={formation.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-[#66BB6A]">
                    {formation.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs sm:text-sm text-gray-500">
                    {formation.duration}
                  </span>
                  <span className="px-2 py-1 bg-[#87CEFA]/20 text-[#002D62] rounded text-xs font-medium">
                    {formation.level}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#002D62] mb-3 group-hover:text-[#66BB6A] transition-colors">
                  {formation.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-2">
                  {formation.description}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-4 py-2 bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
                >
                  En savoir plus
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-[#002D62] rounded-full font-bold text-lg shadow-xl hover:shadow-2xl border-2 border-[#66BB6A] transition-all"
          >
            Voir toutes les formations
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FormationsSection;
