import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Youtube,
  ArrowRight 
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    programs: [
      { name: 'School Programs', path: '/programs/school' },
      { name: 'College Programs', path: '/programs/college' },
      { name: 'Corporate Training', path: '/programs/corporate' },
    ],
    products: [
      { name: 'Robotics Kits', path: '/products?category=kits' },
      { name: 'Sensors & Controllers', path: '/products?category=sensors' },
      { name: 'Accessories', path: '/products?category=accessories' },
    ],
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Innovation Lab', path: '/innovation-lab' },
      { name: 'Contact', path: '/contact' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/lab-of-innovation', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/lab_of_innovation?igsh=MWpqejBtcDVqczFwdw==', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-dark-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">LOI</span>
              </div>
              <h2 className="text-2xl font-heading font-bold">Lab of Innovation</h2>
              <p className="text-primary-400 text-sm mt-1">Robotics Excellence</p>
            </Link>
            
            <p className="text-dark-300 mb-6">
              Leading the future of robotics education, training, and innovation. 
              Empowering students, professionals, and organizations with cutting-edge technology.
            </p>

            <div className="space-y-3">
              <a href="mailto:info.labofinnovation@gmail.com" className="flex items-center space-x-3 text-dark-300 hover:text-primary-400 transition-colors">
                <Mail className="w-5 h-5" />
                <span>info.labofinnovation@gmail.com</span>
              </a>
              <a href="tel:+11234567890" className="flex items-center space-x-3 text-dark-300 hover:text-primary-400 transition-colors">
                <Phone className="w-5 h-5" />
                <span>+91-8949247815</span>
              </a>
              <div className="flex items-start space-x-3 text-dark-300">
                <MapPin className="w-5 h-5 mt-0.5" />
                <span>1169/25, Bhagwan Ganj, Ajmer, Rajasthan (305001)</span>
              </div>
            </div>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4">Programs</h3>
            <ul className="space-y-3">
              {footerLinks.programs.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-300 hover:text-primary-400 transition-colors flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4">Products</h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-300 hover:text-primary-400 transition-colors flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-300 hover:text-primary-400 transition-colors flex items-center group"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-dark-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-dark-800">
        <div className="container-custom py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-heading font-bold mb-4">
              Stay Updated with Innovation
            </h3>
            <p className="text-dark-300 mb-6">
              Subscribe to our newsletter for the latest robotics insights, programs, and exclusive offers.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg bg-dark-800 border border-dark-700 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-primary rounded-lg font-semibold hover:shadow-glow transition-all"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-dark-400 text-sm">
              © {currentYear} Lab of Innovation. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-dark-400 hover:text-primary-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-dark-400 hover:text-primary-400 transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-dark-400 hover:text-primary-400 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
