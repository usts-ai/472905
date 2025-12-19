import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AnimatedCounter: React.FC<{ value: number; suffix?: string; prefix?: string }> = ({
  value,
  suffix = '',
  prefix = '',
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

const StatsSection: React.FC = () => {
  const stats = [
    {
      number: 500,
      suffix: '+',
      label: 'Formations disponibles',
      icon: '📚',
      color: 'from-[#87CEFA] to-[#66BB6A]',
    },
    {
      number: 98,
      suffix: '%',
      label: 'Taux de satisfaction',
      icon: '⭐',
      color: 'from-[#FFD700] to-[#FFA500]',
    },
    {
      number: 15000,
      suffix: '+',
      label: 'Apprenants formés',
      icon: '👥',
      color: 'from-[#66BB6A] to-[#87CEFA]',
    },
    {
      number: 200,
      suffix: '+',
      label: 'Formateurs experts',
      icon: '🎓',
      color: 'from-[#87CEFA] to-[#002D62]',
    },
  ];

  return (
    <section
      id="apropos"
      className="py-20 sm:py-24 bg-gradient-to-br from-[#87CEFA] via-[#66BB6A] to-[#FFD700] relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Phoenix Formation en chiffres
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Des résultats qui parlent d'eux-mêmes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.1, y: -10 }}
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 sm:p-8 text-center shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3, type: 'spring', stiffness: 200 }}
                className="text-4xl sm:text-5xl mb-4"
              >
                {stat.icon}
              </motion.div>
              <div className={`text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                <AnimatedCounter value={stat.number} suffix={stat.suffix} />
              </div>
              <div className="text-sm sm:text-base text-gray-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
