import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, ArrowRight, Bot, Zap } from 'lucide-react';
import AnimatedSection from '../UI/AnimatedSection';
import Card from '../UI/Card';
import Button from '../UI/Button';
import Badge from '../UI/Badge';
import { useApp } from '../../context/AppContext';

const FeaturedProducts = () => {
  const { addToCart } = useApp();
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const sectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const products = [
    {
      id: 1,
      name: 'Arduino Starter Kit Pro',
      category: 'Robotics Kits',
      price: 149.99,
      originalPrice: 199.99,
      rating: 4.8,
      reviews: 234,
      image: '🤖',
      badge: 'Bestseller',
      description: 'Complete robotics kit with Arduino Uno, sensors, motors, and comprehensive tutorials.',
    },
    {
      id: 2,
      name: 'Raspberry Pi Robot Kit',
      category: 'AI & IoT',
      price: 249.99,
      rating: 4.9,
      reviews: 189,
      image: '🔧',
      badge: 'New',
      description: 'Advanced robotics platform with Raspberry Pi 4, camera, and AI capabilities.',
    },
    {
      id: 3,
      name: 'Sensor Expansion Pack',
      category: 'Accessories',
      price: 79.99,
      originalPrice: 99.99,
      rating: 4.7,
      reviews: 156,
      image: '📡',
      badge: 'Sale',
      description: '20+ sensors including ultrasonic, IR, temperature, and motion sensors.',
    },
    {
      id: 4,
      name: 'Servo Motor Bundle',
      category: 'Components',
      price: 59.99,
      rating: 4.6,
      reviews: 98,
      image: '⚙️',
      description: 'Professional-grade servo motors for precise robotic movements.',
    },
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <section ref={sectionRef} className="section-padding bg-gray-50 relative overflow-hidden">
      {/* Parallax Robotics Elements */}
      <motion.div 
        style={{ y: y1, opacity }} 
        className="absolute top-10 left-10 pointer-events-none"
      >
        <motion.div style={{ rotate }}>
          <Bot className="w-40 h-40 text-primary-200 opacity-20" />
        </motion.div>
      </motion.div>

      <motion.div 
        style={{ y: y2, opacity }} 
        className="absolute bottom-10 right-10 pointer-events-none"
      >
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Zap className="w-32 h-32 text-accent-200 opacity-20" />
        </motion.div>
      </motion.div>

      <div className="container-custom relative z-10">
        <AnimatedSection animation="fadeUp" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark-900 mb-4">
            Featured <span className="text-gradient">Products</span>
          </h2>
          <p className="text-xl text-dark-600 max-w-3xl mx-auto">
            High-quality robotics kits, components, and accessories for learners and professionals
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <AnimatedSection
              key={product.id}
              animation="scaleIn"
              delay={index * 0.1}
            >
              <Card 
                className="h-full flex flex-col group"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                {/* Product Image */}
                <div className="relative bg-gradient-to-br from-primary-50 to-secondary-50 p-8 flex items-center justify-center aspect-square">
                  {product.badge && (
                    <div className="absolute top-4 left-4">
                      <Badge variant={
                        product.badge === 'Sale' ? 'danger' :
                        product.badge === 'New' ? 'success' : 'primary'
                      }>
                        {product.badge}
                      </Badge>
                    </div>
                  )}
                  
                  <motion.div
                    animate={{ 
                      scale: hoveredProduct === product.id ? 1.1 : 1,
                      rotate: hoveredProduct === product.id ? 5 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="text-7xl"
                  >
                    {product.image}
                  </motion.div>
                </div>

                {/* Product Info */}
                <div className="p-6 flex-grow flex flex-col">
                  <div className="text-sm text-primary-600 font-semibold mb-2">
                    {product.category}
                  </div>

                  <h3 className="text-lg font-heading font-bold text-dark-900 mb-2 line-clamp-2">
                    {product.name}
                  </h3>

                  <p className="text-sm text-dark-600 mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-dark-600">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-4 mt-auto">
                    <span className="text-2xl font-bold text-dark-900">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-dark-400 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      fullWidth
                      onClick={() => handleAddToCart(product)}
                      className="flex-1"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fadeUp" delay={0.4} className="text-center mt-12">
          <Link to="/products">
            <Button size="lg">
              View All Products
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FeaturedProducts;
