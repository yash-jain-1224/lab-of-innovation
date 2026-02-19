import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, Building2, Users, ArrowRight, Clock, Award, Cpu, Cog } from 'lucide-react';
import AnimatedSection from '../UI/AnimatedSection';
import Card from '../UI/Card';
import Button from '../UI/Button';

const FeaturedPrograms = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const programs = [
    {
      id: 1,
      title: 'School Programs',
      icon: GraduationCap,
      description: 'Age-appropriate robotics curricula designed to spark curiosity and build foundational STEM skills.',
      features: ['Ages 6-18', 'Project-Based Learning', 'Certification'],
      duration: '6-12 Months',
      students: '5000+',
      color: 'from-primary-500 to-primary-600',
      path: '/programs/school',
    },
    {
      id: 2,
      title: 'College Programs',
      icon: Award,
      description: 'Advanced robotics, AI, and IoT programs with hands-on projects and industry collaboration.',
      features: ['Advanced Curriculum', 'Industry Projects', 'Internships'],
      duration: '1-2 Years',
      students: '3000+',
      color: 'from-secondary-500 to-secondary-600',
      path: '/programs/college',
    },
    {
      id: 3,
      title: 'Corporate Training',
      icon: Building2,
      description: 'Customized upskilling programs for organizations embracing automation and innovation.',
      features: ['Custom Workshops', 'On-site Training', 'Certification'],
      duration: 'Flexible',
      students: '2000+',
      color: 'from-accent-500 to-accent-600',
      path: '/programs/corporate',
    },
  ];

  return (
    <section ref={sectionRef} className="section-padding bg-white relative overflow-hidden">
      {/* Parallax Background Elements */}
      <motion.div 
        style={{ y, opacity }} 
        className="absolute top-20 right-10 pointer-events-none"
      >
        <motion.div style={{ rotate }}>
          <Cpu className="w-32 h-32 text-primary-200 opacity-30" />
        </motion.div>
      </motion.div>

      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]), opacity }} 
        className="absolute bottom-20 left-10 pointer-events-none"
      >
        <motion.div style={{ rotate: useTransform(scrollYProgress, [0, 1], [180, 0]) }}>
          <Cog className="w-24 h-24 text-secondary-200 opacity-30" />
        </motion.div>
      </motion.div>

      <div className="container-custom relative z-10">
        <AnimatedSection animation="fadeUp" className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark-900 mb-4">
            Our <span className="text-gradient">Programs</span>
          </h2>
          <p className="text-xl text-dark-600 max-w-3xl mx-auto">
            Comprehensive robotics education tailored for every stage of learning and professional development
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <AnimatedSection
              key={program.id}
              animation="fadeUp"
              delay={index * 0.1}
            >
              <Card className="h-full flex flex-col">
                <div className="p-8 flex-grow">
                  <div className={`w-16 h-16 bg-gradient-to-br ${program.color} rounded-xl flex items-center justify-center mb-6`}>
                    <program.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-heading font-bold text-dark-900 mb-4">
                    {program.title}
                  </h3>

                  <p className="text-dark-600 mb-6 leading-relaxed">
                    {program.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    {program.features.map((feature, i) => (
                      <div key={i} className="flex items-center text-dark-700">
                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between py-4 border-t border-gray-200">
                    <div className="flex items-center text-sm text-dark-600">
                      <Clock className="w-4 h-4 mr-2" />
                      {program.duration}
                    </div>
                    <div className="flex items-center text-sm text-dark-600">
                      <Users className="w-4 h-4 mr-2" />
                      {program.students}
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gray-50 border-t border-gray-100">
                  <Link to={program.path}>
                    <Button fullWidth variant="outline" className="group">
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fadeUp" delay={0.4} className="text-center mt-12">
          <Link to="/programs/school">
            <Button size="lg">
              View All Programs
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FeaturedPrograms;
