import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import AnimatedSection from '../../components/UI/AnimatedSection';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import FeaturedProducts from '../../components/Home/FeaturedProducts';

const Products = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-primary-900 via-dark-900 to-secondary-900">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp" className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
              Robotics <span className="text-gradient bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">Products</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              High-quality kits, components, and accessories for learners and professionals
            </p>
            
            {/* Search Bar */}
            <div className="flex gap-4 max-w-2xl mx-auto">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <Button variant="secondary" className="bg-white text-primary-600">
                <Filter className="w-5 h-5" />
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <FeaturedProducts />
    </div>
  );
};

export default Products;
