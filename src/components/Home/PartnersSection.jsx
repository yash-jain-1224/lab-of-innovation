import { motion } from 'framer-motion';
import AnimatedSection from '../UI/AnimatedSection';

const PartnersSection = () => {
  const partners = [
    { name: 'TechCorp', logo: '🏢' },
    { name: 'EduTech', logo: '🎓' },
    { name: 'RoboSys', logo: '🤖' },
    { name: 'InnovateLab', logo: '🔬' },
    { name: 'FutureTech', logo: '🚀' },
    { name: 'SmartAI', logo: '🧠' },
    { name: 'AutoMate', logo: '⚡' },
    { name: 'DataDrive', logo: '📊' },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection animation="fadeUp" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark-900 mb-4">
            Trusted by <span className="text-gradient">Industry Leaders</span>
          </h2>
          <p className="text-xl text-dark-600 max-w-2xl mx-auto">
            Partnering with leading organizations to drive innovation and excellence
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {partners.map((partner, index) => (
            <AnimatedSection
              key={index}
              animation="scaleIn"
              delay={index * 0.05}
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gray-50 rounded-xl p-6 flex flex-col items-center justify-center aspect-square hover:bg-primary-50 transition-colors cursor-pointer"
              >
                <div className="text-4xl mb-2">{partner.logo}</div>
                <div className="text-xs font-semibold text-dark-700 text-center">
                  {partner.name}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
