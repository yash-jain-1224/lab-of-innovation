import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Cpu, Zap, Cog, Bot, Wifi, CircuitBoard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import Button from '../UI/Button';
import roboticsImage from '../../assets/img/1769856146152.png';

const HeroSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  const roboticsIcons = [
    { Icon: Cpu, position: 'top-20 left-[10%]', delay: 0, color: 'text-primary-400' },
    { Icon: Bot, position: 'top-40 right-[15%]', delay: 0.2, color: 'text-secondary-400' },
    { Icon: Cog, position: 'bottom-32 left-[20%]', delay: 0.4, color: 'text-accent-400' },
    { Icon: Zap, position: 'top-[60%] right-[10%]', delay: 0.6, color: 'text-primary-300' },
    { Icon: Wifi, position: 'bottom-40 right-[25%]', delay: 0.8, color: 'text-secondary-300' },
    { Icon: CircuitBoard, position: 'top-[45%] left-[8%]', delay: 1, color: 'text-accent-300' },
  ];

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900">
      {/* Parallax Robotics Icons */}
      <motion.div style={{ y: y1, opacity }} className="absolute inset-0 pointer-events-none">
        {roboticsIcons.map(({ Icon, position, delay, color }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.15, scale: 1 }}
            transition={{ delay, duration: 0.8 }}
            className={`absolute ${position}`}
          >
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
              }}
            >
              <Icon className={`w-16 h-16 ${color}`} />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Animated Background */}
      <motion.div style={{ y: y2 }} className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-4000"></div>
      </motion.div>

      {/* Grid Pattern with Parallax */}
      <motion.div style={{ y: y3, opacity }} className="absolute inset-0 bg-grid-pattern opacity-10"></motion.div>

      <motion.div style={{ scale }} className="container-custom relative z-10 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-6"
            >
              <span className="px-4 py-2 bg-primary-500/20 border border-primary-500/50 rounded-full text-primary-300 text-sm font-semibold backdrop-blur-sm">
                🚀 Leading Robotics Innovation Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight"
            >
              Innovate.
              <br />
              <span className="text-gradient bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400 bg-clip-text text-transparent">
                Build. Transform.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 mb-8 leading-relaxed"
            >
              Empowering the next generation with cutting-edge robotics education, 
              professional training, and innovative product solutions. Join thousands 
              in shaping the future of technology.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/programs/school">
                <Button size="lg" className="group">
                  Explore Programs
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              
              <Link to="/products">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Shop Products
                </Button>
              </Link>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/10"
            >
              {[
                { value: '1K+', label: 'Students Trained' },
                { value: '20+', label: 'Organizations' },
                { value: '100+', label: 'Innovation Projects' },
              ].map((stat, index) => (
                <div key={index}>
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - 3D Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              {/* Main Image Placeholder */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="relative bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-3xl p-8 backdrop-blur-sm border border-white/10"
              >
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img 
                    src={roboticsImage} 
                    alt="Lab of Innovation - Robotics Platform" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -right-6 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">Live Labs</div>
                    <div className="text-gray-300 text-sm">Active Now</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20"
              >
                <div className="text-white font-semibold mb-2">Success Rate</div>
                <div className="flex items-end space-x-1">
                  {[40, 70, 50, 90, 60, 95].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: i * 0.1 + 0.5, duration: 0.5 }}
                      className="w-6 bg-gradient-to-t from-primary-600 to-accent-500 rounded-sm"
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/30 to-secondary-500/30 blur-3xl"></div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator with Parallax
      <motion.div
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white opacity-60"
      >
        <div className="text-sm mb-2">Scroll to explore</div>
        <div className="w-6 h-10 border-2 border-white rounded-full mx-auto relative">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white rounded-full absolute left-1/2 transform -translate-x-1/2 top-2"
          />
        </div>
      </motion.div> */}
    </section>
  );
};

export default HeroSection;
