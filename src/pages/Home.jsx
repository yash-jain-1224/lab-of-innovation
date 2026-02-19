import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Cpu, Zap, Cog, Bot, Wifi, CircuitBoard, Rocket, Brain } from 'lucide-react';
import HeroSection from '../components/Home/HeroSection';
import StatsSection from '../components/Home/StatsSection';
import FeaturedPrograms from '../components/Home/FeaturedPrograms';
import FeaturedProducts from '../components/Home/FeaturedProducts';
import ParallaxSection from '../components/Home/ParallaxSection';
import PartnersSection from '../components/Home/PartnersSection';
import TestimonialsSection from '../components/Home/TestimonialsSection';
import CTASection from '../components/Home/CTASection';

const Home = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const floatingIcons = [
    { Icon: Cpu, top: '20%', left: '5%', color: 'text-primary-400', size: 'w-12 h-12' },
    { Icon: Bot, top: '35%', right: '8%', color: 'text-secondary-400', size: 'w-16 h-16' },
    { Icon: Cog, top: '50%', left: '3%', color: 'text-accent-400', size: 'w-14 h-14' },
    { Icon: Zap, top: '65%', right: '5%', color: 'text-primary-300', size: 'w-10 h-10' },
    { Icon: Wifi, top: '80%', left: '7%', color: 'text-secondary-300', size: 'w-12 h-12' },
    { Icon: CircuitBoard, top: '45%', right: '3%', color: 'text-accent-300', size: 'w-16 h-16' },
    { Icon: Rocket, top: '25%', right: '12%', color: 'text-primary-500', size: 'w-14 h-14' },
    { Icon: Brain, top: '75%', right: '10%', color: 'text-secondary-500', size: 'w-12 h-12' },
  ];

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      {/* Parallax Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Floating Robotics Icons - Layer 1 (Slow) */}
        <motion.div style={{ y: y1 }} className="absolute inset-0">
          {floatingIcons.slice(0, 4).map(({ Icon, top, left, right, color, size }, index) => (
            <motion.div
              key={`slow-${index}`}
              className="absolute"
              style={{ top, left, right }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.08, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 1 }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  y: [0, -20, 0]
                }}
                transition={{ 
                  rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
                  y: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
                }}
              >
                <Icon className={`${size} ${color}`} />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Robotics Icons - Layer 2 (Fast) */}
        <motion.div style={{ y: y2 }} className="absolute inset-0">
          {floatingIcons.slice(4).map(({ Icon, top, left, right, color, size }, index) => (
            <motion.div
              key={`fast-${index}`}
              className="absolute"
              style={{ top, left, right }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.1, scale: 1 }}
              transition={{ delay: (index + 4) * 0.2, duration: 1 }}
            >
              <motion.div
                animate={{ 
                  rotate: [360, 0],
                  y: [0, 20, 0]
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                  y: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
                }}
              >
                <Icon className={`${size} ${color}`} />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated Circuit Lines */}
        <motion.div style={{ rotate }} className="absolute top-1/4 left-1/4 w-64 h-64 opacity-5">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <motion.path
              d="M 20 20 L 80 20 L 80 80 L 180 80 L 180 180"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              className="text-primary-400"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle cx="80" cy="80" r="5" fill="currentColor" className="text-primary-400">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
            </motion.circle>
          </svg>
        </motion.div>
      </div>

      {/* Content Sections */}
      <div className="relative z-10">
        <HeroSection />
        <StatsSection />
        <ParallaxSection />
        <FeaturedPrograms />
        {/* <FeaturedProducts /> */}
        <TestimonialsSection />
        <PartnersSection />
        <CTASection />
      </div>
    </div>
  );
};

export default Home;
