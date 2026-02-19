import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const { getCartCount } = useApp();

  // Pages with dark hero sections where text should be white initially
  const darkHeroPages = ['/', '/features/hands-on-learning'];
  const hasDarkHero = darkHeroPages.includes(location.pathname);
  
  // Determine if we should use dark text (either scrolled on dark hero pages, or always on other pages)
  const useDarkText = isScrolled || !hasDarkHero;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const navigation = [
    { name: 'Home', path: '/' },
    {
      name: 'Programs',
      dropdown: [
        { name: 'School Programs', path: '/programs/school' },
        { name: 'College Programs', path: '/programs/college' },
        { name: 'Corporate Training', path: '/programs/corporate' },
      ]
    },
    // { name: 'Products', path: '/products' },
    { name: 'Innovation Lab', path: '/innovation-lab' },
    {
      name: 'Features',
      dropdown: [
        { name: 'Hands-On Learning', path: '/features/hands-on-learning' },
        { name: 'Expert Instructors', path: '/features/expert-instructors' },
        { name: 'Certifications', path: '/features/certifications' },
        { name: 'Ongoing Support', path: '/features/ongoing-support' },
        { name: 'Schedule Consultation', path: '/features/schedule-consultation' },
      ]
    },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const cartCount = getCartCount();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">LOI</span>
              </div>
            </motion.div>
            <div className="hidden sm:block">
              <h1 className={`text-xl font-heading font-bold transition-colors ${
                useDarkText ? 'text-dark-900' : 'text-white'
              }`}>
                Lab of Innovation
              </h1>
              <p className={`text-xs transition-colors ${
                useDarkText ? 'text-dark-500' : 'text-gray-300'
              }`}>
                Robotics Excellence
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <>
                    <button className={`flex items-center space-x-1 font-medium transition-colors ${
                      useDarkText 
                        ? 'text-dark-700 hover:text-primary-600' 
                        : 'text-white hover:text-primary-300'
                    }`}>
                      <span>{item.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2"
                        >
                          {item.dropdown.map((subItem) => (
                            <Link
                              key={subItem.path}
                              to={subItem.path}
                              className="block px-4 py-2 text-dark-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    to={item.path}
                    className={`font-medium transition-colors ${
                      useDarkText 
                        ? 'text-dark-700 hover:text-primary-600' 
                        : 'text-white hover:text-primary-300'
                    } ${
                      location.pathname === item.path ? 'text-primary-600' : ''
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  useDarkText
                    ? 'bg-primary-100 text-primary-600 hover:bg-primary-200'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-accent-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.div>
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center ${
                useDarkText
                  ? 'bg-primary-100 text-primary-600'
                  : 'bg-white/20 text-white'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden"
            >
              <nav className="py-4">
                {navigation.map((item) => (
                  <div key={item.name}>
                    {item.dropdown ? (
                      <div>
                        <button
                          onClick={() => setActiveDropdown(
                            activeDropdown === item.name ? null : item.name
                          )}
                          className="w-full flex items-center justify-between px-4 py-3 text-dark-700 hover:bg-primary-50"
                        >
                          <span className="font-medium">{item.name}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              activeDropdown === item.name ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: 'auto' }}
                              exit={{ height: 0 }}
                              className="bg-primary-50"
                            >
                              {item.dropdown.map((subItem) => (
                                <Link
                                  key={subItem.path}
                                  to={subItem.path}
                                  className="block px-8 py-2 text-dark-600 hover:text-primary-600"
                                >
                                  {subItem.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={item.path}
                        className={`block px-4 py-3 text-dark-700 hover:bg-primary-50 font-medium ${
                          location.pathname === item.path ? 'text-primary-600 bg-primary-50' : ''
                        }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
