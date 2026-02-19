import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Users, Package, Award, TrendingUp } from 'lucide-react';
import AnimatedSection from '../UI/AnimatedSection';

const StatsSection = () => {
  const stats = [
    {
      icon: Users,
      value: 1000,
      suffix: '+',
      label: 'Students Trained',
      color: 'from-primary-500 to-primary-600',
    },
    {
      icon: Package,
      value: 2000,
      suffix: '+',
      label: 'Kits Sold',
      color: 'from-secondary-500 to-secondary-600',
    },
    {
      icon: Award,
      value: 20,
      suffix: '+',
      label: 'Partner Organizations',
      color: 'from-accent-500 to-accent-600',
    },
    {
      icon: TrendingUp,
      value: 95,
      suffix: '%',
      label: 'Success Rate',
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <AnimatedSection animation="fadeUp" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark-900 mb-4">
            Impact That <span className="text-gradient">Matters</span>
          </h2>
          <p className="text-xl text-dark-600 max-w-2xl mx-auto">
            Transforming education and industry through innovation and excellence
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <AnimatedSection
              key={index}
              animation="scaleIn"
              delay={index * 0.1}
            >
              <StatCard {...stat} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ icon: Icon, value, suffix, label, color }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -10 }}
      className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
    >
      <div className={`w-16 h-16 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center mb-6`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      
      <div className="text-4xl font-bold text-dark-900 mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      
      <div className="text-dark-600 font-medium">{label}</div>
    </motion.div>
  );
};

export default StatsSection;
