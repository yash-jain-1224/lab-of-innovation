import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Users, Target, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../UI/Button';
import parallaxImage from '../../assets/img/parallax.png';

const ParallaxSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  const features = [
    {
      icon: Award,
      title: 'Excellence in Education',
      description: 'Industry-recognized certifications and hands-on training programs',
      color: 'from-primary-500 to-primary-600'
    },
    {
      icon: Users,
      title: 'Expert Mentorship',
      description: 'Learn from industry professionals with years of experience',
      color: 'from-secondary-500 to-secondary-600'
    },
    {
      icon: Target,
      title: 'Career-Focused',
      description: 'Programs designed to prepare you for real-world challenges',
      color: 'from-accent-500 to-accent-600'
    },
    {
      icon: Zap,
      title: 'Cutting-Edge Tech',
      description: 'Access to latest robotics and AI technology platforms',
      color: 'from-primary-400 to-secondary-400'
    }
  ];

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden bg-dark-900">
      {/* Parallax Background Image */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${parallaxImage})`,
            backgroundAttachment: 'fixed'
          }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900/90 via-primary-900/80 to-secondary-900/90"></div>
      </motion.div>

      {/* Content */}
      <div className="container-custom relative z-10 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            style={{ opacity, scale }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 bg-primary-500/20 border border-primary-500/50 rounded-full text-primary-300 text-sm font-semibold backdrop-blur-sm mb-6">
                🎓 Transform Your Future
              </span>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
                Empowering Innovation
                <br />
                <span className="text-gradient bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400 bg-clip-text text-transparent">
                  Through Education
                </span>
              </h2>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Join a community of innovators, thinkers, and makers who are shaping the future of technology. 
                Our comprehensive programs combine theoretical knowledge with practical, hands-on experience 
                in robotics, AI, and automation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/programs/school">
                  <Button size="lg" className="group bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700">
                    Explore Programs
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                
                <Link to="/features/schedule-consultation">
                  <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                    Book Consultation
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/20">
                <div>
                  <div className="text-4xl font-bold text-primary-400 mb-2">98%</div>
                  <div className="text-sm text-gray-400">Student Satisfaction</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-secondary-400 mb-2">15+</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Feature Cards */}
          <motion.div
            style={{ opacity }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-primary-400/50 transition-all duration-300"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity,
          ease: 'linear'
        }}
        className="absolute top-20 right-20 w-32 h-32 border-4 border-primary-400/20 rounded-full"
      />
      
      <motion.div
        animate={{ 
          rotate: [360, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity,
          ease: 'linear'
        }}
        className="absolute bottom-20 left-20 w-24 h-24 border-4 border-secondary-400/20 rounded-full"
      />
    </section>
  );
};

export default ParallaxSection;
