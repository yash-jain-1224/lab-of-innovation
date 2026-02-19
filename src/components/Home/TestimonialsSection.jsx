import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import AnimatedSection from '../UI/AnimatedSection';

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Naveen Kumar',
      role: 'High School Teacher',
      organization: 'Rashtriya Military School',
      image: '👨‍🔬',
      content: 'Lab of Innovation transformed our STEM program. Students are more engaged and excited about robotics than ever before. The curriculum is comprehensive and the support is exceptional.',
      rating: 5,
    },
    {
      name: 'Amit Alfred',
      role: 'High School Teacher',
      organization: 'Maheshwari Public School',
      image: '👨‍🔬',
      content: 'The school program provided our students with industry-relevant skills. Many secured internships and jobs in leading tech companies. Truly outstanding!',
      rating: 5,
    },
    {
      name: 'Rekha Mehra',
      role: 'Principal of College',
      organization: 'Government Engineering College',
      image: '👩‍💼',
      content: 'Corporate training exceeded our expectations. Our team upskilled quickly and we saw immediate improvements in automation projects. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Yogendra Singh',
      role: 'HOD of Robotics',
      organization: 'Savitri College',
      image: '👨‍🏫',
      content: 'The college program provided our students with industry-relevant skills. Many secured internships and jobs in leading tech companies. Truly outstanding!',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-gradient-to-br from-primary-900 via-dark-900 to-secondary-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-secondary-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <AnimatedSection animation="fadeUp" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            What Our <span className="text-gradient bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">Community Says</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Hear from educators, students, and professionals who've experienced our programs
          </p>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20"
              >
                <Quote className="w-12 h-12 text-primary-400 mb-6" />

                <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed italic">
                  "{testimonials[activeIndex].content}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-3xl">
                    {testimonials[activeIndex].image}
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg">
                      {testimonials[activeIndex].name}
                    </div>
                    <div className="text-primary-300">
                      {testimonials[activeIndex].role}
                    </div>
                    <div className="text-gray-400 text-sm">
                      {testimonials[activeIndex].organization}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeIndex
                      ? 'w-8 bg-primary-400'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
